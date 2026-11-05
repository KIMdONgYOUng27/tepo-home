extends SceneTree
var g: Node2D
var samples:Array[float]=[]
var start:=0
var previous:=0
var frames:=0
var calls:=0.0
func _initialize() -> void: call_deferred("run")
func run() -> void:
	g=load("res://main.tscn").instantiate()
	root.add_child(g)
	await process_frame
	g.persist_results=false
	g.sound_enabled=false
	g.start_game()
	g.set_process(false)
	g.elapsed=1150
	g.boss_index=g.encounters.bosses.size()
	g.blessing_index=g.encounters.blessing_bosses.size()
	g.swarm_index=g.encounters.swarms.size()
	g.elite_check=g.encounters.miniboss.checks.size()
	g.upgrades={"sand":8,"chain":8,"shell":8,"rain":8,"bowl":8,"stone":8,"power":5,"amount":2,"area":5,"haste":5}
	var birds:bool="--birds" in OS.get_cmdline_user_args()
	if birds: g.upgrades={"gull_union":8,"wing_union":1,"wave":8,"tetra":8,"rain":8,"bowl":8,"power":5,"amount":2,"area":5,"haste":5,"revive":2}
	g.rng.seed=18018
	g.enemies.clear()
	for n in 112:
		if not g.spawn_enemy(false,false,n%9): continue
		var e:Dictionary=g.enemies[-1]
		e.pos=g.player+Vector2.from_angle(TAU*n/112.0)*(160+n%17*22)
		e.hp=1000000
		e.max_hp=e.hp
	g.rng.seed=18018
	g.timers.spawn=9999
	for n in 120: g.tick(1.0/60.0,Vector2.ZERO)
	start=Time.get_ticks_usec()
	for n in 1200:
		var began:=Time.get_ticks_usec()
		g.hp=g.max_health();g.invulnerable=10
		g.tick(1.0/60.0,Vector2.from_angle(n*0.01)*0.3)
		samples.append((Time.get_ticks_usec()-began)/1000.0)
		if g.state!="running": g.state="running";g.hud.clear_modal()
	var total:=0.0
	for ms in samples: total+=ms
	samples.sort()
	print("CPU18: ",JSON.stringify({"mean_tick_ms":total/samples.size(),"p95_tick_ms":samples[int(samples.size()*0.95)],"ticks":samples.size(),"enemies":g.enemies.size(),"bullets":g.bullets.size()}))
	quit()
