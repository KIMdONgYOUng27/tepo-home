extends SceneTree
func _initialize() -> void: call_deferred("run")
func run() -> void:
	var g=load("res://main.tscn").instantiate()
	root.add_child(g)
	await process_frame
	g.set_process(false);g.persist_results=false;g.sound_enabled=false
	root.size=Vector2i(1280,800)
	for evolved_version in [false,true]:
		g.start_game();g.enemies.clear();g.pickups.clear();g.chests.clear()
		g.upgrades={"wave":7,"power":1} if evolved_version else {"wave":8}
		g.banner="진화 전 · 파도 웨이브"
		g.banner_time=5
		if evolved_version:
			g.apply_upgrade(g.catalog.filter(func(item):return item.get("weapon","")=="wave")[0])
		g.aim=Vector2.RIGHT
		g.arsenal.cast("wave",g.arsenal.stats("wave"))
		for n in 28:
			g.elapsed+=0.016;g.arsenal.update_pending(0.016);g.arsenal.update_missiles(0.016)
		g.camera.position=g.player
		g.hud.refresh();g.queue_redraw()
		await process_frame
		await RenderingServer.frame_post_draw
		root.get_texture().get_image().save_png("../output/tepo-v16-wave-evolved.png" if evolved_version else "../output/tepo-v16-wave-base.png")
	quit()
