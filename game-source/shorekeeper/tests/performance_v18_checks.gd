extends SceneTree
var errors:=0
func _initialize() -> void: call_deferred("run")
func check(ok:bool,message:String) -> void:
	if not ok: errors+=1;push_error("PERFORMANCE18: "+message)
func run() -> void:
	var g=load("res://main.tscn").instantiate()
	root.add_child(g)
	await process_frame
	g.set_process(false);g.persist_results=false;g.sound_enabled=false
	g.start_game();g.enemies.clear()
	var rng:=RandomNumberGenerator.new();rng.seed=18018
	# Include negative coordinates, grid borders, dead enemies and the largest boss.
	for n in 144:
		g.enemies.append({"id":n+1,"hp":0.0 if n%17==0 else 100.0,"radius":42.0 if n%4==0 else rng.randf_range(8,30),"pos":Vector2(rng.randi_range(-8,8)*160,rng.randi_range(-8,8)*160)+Vector2(rng.randf_range(-0.01,0.01),rng.randf_range(-0.01,0.01))})
	g.build_grid()
	var comparisons:=0
	for trial in 300:
		var origin:=Vector2(rng.randf_range(-1400,1400),rng.randf_range(-1400,1400))
		var radius:float=[0.0,3.0,24.0,100.0,400.0,1600.0][trial%6]
		var finish:Vector2=origin+Vector2.from_angle(rng.randf()*TAU)*(0 if trial%7==0 else rng.randf_range(0,1200))
		var middle:Vector2=(origin+finish)*0.5
		var circles:Array=g.nearby(origin,radius)
		var capsules:Array=g.nearby(middle,origin.distance_to(finish)*0.5+radius)
		var strokes:Array=g.nearby(origin,origin.distance_to(finish)+radius)
		for e in g.enemies:
			if e.hp<=0: continue
			var threshold:float=radius+e.radius
			if origin.distance_squared_to(e.pos)<=threshold*threshold: check(circles.has(e),"circle broadphase must retain every true hit")
			var nearest:Vector2=Geometry2D.get_closest_point_to_segment(e.pos,origin,finish)
			if nearest.distance_squared_to(e.pos)<=threshold*threshold:
				check(capsules.has(e),"swept projectile must retain every true hit")
				check(strokes.has(e),"long melee with enlarged area must retain every true hit")
			check((nearest.distance_to(e.pos)>threshold)==(nearest.distance_squared_to(e.pos)>threshold*threshold),"squared narrowphase matches previous distance comparison")
			comparisons+=1
	var keys:Dictionary={}
	for n in 12:
		for id in [1,112,1000000,4294967295]:
			var key:int=(n<<32)|id
			check(not keys.has(key),"orbit cooldown keys do not collide across enemy IDs or orbiters")
			keys[key]=true
	# Nearby's existing 42-unit padding must cover all configured creature sizes.
	g.enemies.clear()
	for kind in g.encounters.creatures.size():
		if g.spawn_enemy(false,false,kind): check(g.enemies[-1].radius<=42,"creature fits broadphase padding")
	print("PERFORMANCE18: %d errors; %d exhaustive collision comparisons"%[errors,comparisons])
	quit(1 if errors else 0)
