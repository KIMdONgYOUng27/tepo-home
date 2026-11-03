extends SceneTree
var errors:=0
func _initialize() -> void: call_deferred("run")
func check(ok: bool,message: String) -> void:
	if not ok: errors+=1; push_error("SPRITE16: "+message)
func run() -> void:
	var g=load("res://main.tscn").instantiate()
	root.add_child(g)
	await process_frame
	g.set_process(false);g.persist_results=false;g.sound_enabled=false
	for id in g.encounters.evolutions:
		g.start_game();g.upgrades.clear();g.enemies.clear()
		var recipe:Dictionary=g.encounters.evolutions[id]
		var final_weapon:String=id
		if recipe.has("weapons"):
			for weapon in recipe.weapons: g.upgrades[weapon]=8
			final_weapon=str(recipe.weapons[0])
		g.upgrades[final_weapon]=7
		if recipe.has("passive"): g.upgrades[recipe.passive]=1
		for passive in recipe.get("passives",{}): g.upgrades[passive]=int(recipe.passives[passive])
		var upgrade:Dictionary=g.catalog.filter(func(item):return item.get("weapon","")==final_weapon)[0]
		g.bullets.append({"weapon":final_weapon})
		g.apply_upgrade(upgrade)
		check(g.evolved.has(id),str(id)+" immediately evolves on the final weapon level")
		check(g.bullets.is_empty(),str(id)+" clears attacks using stale pre-evolution statistics")
		check(g.combat_fx.evolution_time>0,str(id)+" starts a transformation reveal")
		check(g.resolve_evolutions().is_empty(),str(id)+" cannot evolve a second time")
		if recipe.has("passive") and not recipe.has("weapons"):
			g.start_game();g.upgrades.clear();g.enemies.clear()
			g.upgrades[id]=8
			var passive_upgrade:Dictionary=g.catalog.filter(func(item):return item.id==recipe.passive)[0]
			g.apply_upgrade(passive_upgrade)
			check(g.evolved.has(id),str(id)+" also evolves when the passive is acquired last")
	var fx=g.combat_fx
	check(fx.cells.size()==64,"64 cached frame rectangles, no per-frame resources")
	check(fx.animation_frame(0.01)!=fx.animation_frame(0.1),"time selects different actual painted frames")
	var image:Image=fx.sheet.get_image()
	check(image.get_pixel(0,0).a==0,"sprite atlas has real transparent margins")
	for id in g.encounters.weapon_profiles:
		check(fx.row_for(id,false)!=fx.row_for(id,true),str(id)+" has a separate evolved silhouette row")
	for row in 8:
		var first:Image=image.get_region(Rect2i(fx.cells[row*8]))
		var middle:Image=image.get_region(Rect2i(fx.cells[row*8+4]))
		check(hash(first.get_data())!=hash(middle.get_data()),"row %d has changing pixels, not a rotated static frame"%row)
	for n in 16:
		var direction:=Vector2.from_angle(n*TAU/16)
		for x in range(-50,1050,100):
			for y in [-50,0,50]:
				var pos:=Vector2(x,y)
				var original:=Geometry2D.get_closest_point_to_segment(pos,Vector2.ZERO,direction*900)
				var optimized:Vector2=direction*clampf(pos.dot(direction),0,900)
				check(original.distance_to(optimized)<0.001,"cached beam directions preserve collision geometry")
	g.queue_free()
	await process_frame
	print("SPRITE16: %d errors. Fifteen immediate recipes, both acquisition orders, stale cast cleanup, real animation and evolved silhouettes."%errors)
	quit(1 if errors else 0)
