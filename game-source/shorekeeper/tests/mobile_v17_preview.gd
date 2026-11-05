extends SceneTree
func _initialize() -> void: call_deferred("run")
func shot(g: Node,path: String) -> void:
	g.hud.refresh();g.queue_redraw()
	await process_frame
	await RenderingServer.frame_post_draw
	root.get_texture().get_image().save_png(path)
func run() -> void:
	var g=load("res://main.tscn").instantiate()
	root.add_child(g)
	await process_frame
	g.set_process(false);g.persist_results=false;g.sound_enabled=false
	root.size=Vector2i(1704,786) # 852×393 CSS at 2× mobile density.
	g.set_meta("mobile_preview",true)
	g.start_game();g.hud.resize_layout(false)
	g.upgrades={"sand":7,"wave":7,"tetra":7,"regen":4,"power":4,"amount":2}
	g.state="levelup"
	g.selected_options=g.catalog.filter(func(item):return item.id in ["sand_level","wave_level","tetra_level","regen"])
	g.hud.show_choices(g.selected_options)
	for n in 10: await process_frame
	await shot(g,"../output/tepo-v17-mobile-cards.png")
	g.start_game();g.enemies.clear();g.pickups.clear();g.chests.clear()
	g.upgrades={"chain":8,"shell":8,"snack":8,"stone":8,"kelp":8,"rain":8,"power":3,"area":2}
	g.timers.spawn=100
	for n in 20:
		g.spawn_enemy(false,false,n%9)
		g.enemies[-1].pos=g.player+Vector2.from_angle(n*TAU/20)*(300+n%3*70)
		g.enemies[-1].hp=1000000;g.enemies[-1].max_hp=1000000
	for n in 14:
		g.invulnerable=5;g.tick(0.016,Vector2.ZERO)
		await process_frame
	for n in 10:
		var offset:=Vector2.from_angle(n*TAU/10)*(180+n%3*80)
		g.enemy_shots.append({"pos":g.player+offset,"dir":-offset.normalized(),"life":4.0,"age":n*0.07,"human":n%2==0})
	g.enemies[0].warning=0.7
	g.camera.position=g.player
	g.banner="적탄은 산호색 · 보라색 / 아군 물결과 구분"
	g.banner_time=5
	await shot(g,"../output/tepo-v17-mobile-combat.png")
	for id in ["chain","shell","snack","stone","kelp","rain"]: g.perform_evolution(id)
	g.arsenal.reset();g.bullets.clear()
	for n in 14:
		g.invulnerable=5;g.tick(0.016,Vector2.ZERO)
		await process_frame
	await shot(g,"../output/tepo-v17-mobile-evolved.png")
	print("MOBILE17 preview: 1704×786 retina card, combat and evolved captures.")
	quit()
