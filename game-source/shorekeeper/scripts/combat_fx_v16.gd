extends "res://scripts/combat_fx_v9.gd"

# All animated silhouettes use a shared raster flipbook, not stretched primitives.
var sheet:Texture2D
var cells:Array[Rect2]=[]
var evolution_time:=0.0
var evolution_id:=""
var render_count:=0

func _init() -> void:
	sheet=load("res://assets/vfx-sprites-v16.png")
	var cell:=Vector2(sheet.get_width()/8.0,sheet.get_height()/8.0)
	for row in 8:
		for column in 8: cells.append(Rect2(Vector2(column,row)*cell,cell))

func reset() -> void:
	super.reset()
	evolution_time=0
	evolution_id=""

func update(dt: float) -> void:
	super.update(dt)
	evolution_time=maxf(0,evolution_time-dt)

func evolution(id: String) -> void:
	evolution_id=id
	evolution_time=1.2

func row_for(id: String,evolved: bool=false,impact: bool=false) -> int:
	if impact: return 7 if evolved else 6
	var row:=0 if id in ["sand","pearl","shell","snack","stone","heat"] else (4 if id in ["chain","bowl","kelp","anchor"] else 2)
	return row+(1 if evolved else 0)

func animation_frame(clock: float,loop: bool=true) -> int:
	# Ping-pong the actual shape changes; avoid jumping from the largest to smallest frame.
	if not loop: return clampi(int(clock*8),0,7)
	var step:=posmod(int(clock*16),10)
	return 2+(step if step<6 else 10-step)

func sprite(target: Node2D,row: int,frame: int,pos: Vector2,size: Vector2,angle: float=0,tint: Color=Color.WHITE) -> void:
	if size.x<1 or size.y<1: return
	if angle==0:
		target.draw_texture_rect_region(sheet,Rect2(pos-size/2,size),cells[row*8+clampi(frame,0,7)],tint)
	else:
		target.draw_set_transform(pos,angle)
		target.draw_texture_rect_region(sheet,Rect2(-size/2,size),cells[row*8+clampi(frame,0,7)],tint)
		target.draw_set_transform(Vector2.ZERO)
	render_count+=1

func paint_impact(target: Node2D,pos: Vector2,id: String,t: float,evolved: bool=false,radius: float=0) -> void:
	var size:=maxf(110,radius*2.4)*(1.20 if evolved else 1.0)
	sprite(target,row_for(id,evolved,true),animation_frame(t,false),pos,Vector2.ONE*size,0,Color(1,1,1,1-smoothstep(0.70,1,t)))

func draw_events() -> void:
	for event_value in events:
		if not g.on_screen(event_value.pos,180): continue
		var t:float=event_value.age/event_value.life
		var evolved:bool=g.evolved.has(str(event_value.id))
		if event_value.kind=="hit":
			paint_impact(g,event_value.pos,event_value.id,t,evolved,event_value.size)
		else:
			var dir:Vector2=event_value.dir
			sprite(g,row_for(event_value.id,evolved),clampi(int(t*8),0,7),event_value.pos+dir*32,Vector2(95,85),dir.angle(),Color(1,1,1,(1-t)*0.8))

func draw_flight(z: Dictionary,decorated: bool=true) -> void:
	var flight:float=z.get("flight",0.0)
	if flight<=0 or z.delay>flight: return
	var t:=clampf(1-z.delay/flight,0,1)
	var start:Vector2=z.get("origin",z.pos+Vector2(0,-380))
	var pos:Vector2=start.lerp(z.pos,t*t if z.kind=="impact" else t)
	if z.kind=="bird": pos.y-=sin(t*PI)*65
	var evolved:bool=g.evolved.has(str(z.weapon))
	if decorated: sprite(g,4+(1 if evolved else 0),animation_frame(t),pos+Vector2(0,-28),Vector2(90,100),PI/2,Color(1,1,1,0.75))
	if z.kind=="impact": g.draw_tetrapod(pos,1.35 if not evolved else 1.75,Color.WHITE)
	else: sprite(g,1 if evolved else 0,animation_frame(t),pos,Vector2(55,55),PI/2)

func draw_arsenal() -> void:
	render_count=0
	var a:RefCounted=g.arsenal
	var light:bool=g.presentation.light_effects()
	var decoration_budget:=6 if light else 16
	for b in g.bullets:
		if not g.on_screen(b.pos,130): continue
		draw_projectile(b,decoration_budget>0)
		decoration_budget-=1
	draw_chains(a,light)
	for orbit in a.orbits:
		for n in int(orbit.count):
			var angle:float=orbit.age*orbit.speed+TAU*n/orbit.count+orbit.phase
			var pos:Vector2=g.player+Vector2.from_angle(angle)*g.orbit_radius()
			if decoration_budget>0:
				decoration_budget-=1
				sprite(g,5 if g.evolved.has("bowl") else 4,animation_frame(orbit.age+n*0.1),pos,Vector2(110,100),angle+PI/2)
			g.draw_bowl(pos,orbit.radius/22*1.4)
	draw_aura(a,light)
	var decorated:=0
	for z in a.flights:
		if not g.on_screen(z.pos,430): continue
		draw_flight(z,decorated<(3 if light else 8))
		decorated+=1
	var zone_cells:Dictionary={}
	var zone_budget:=14 if light else 24
	var cloud_budget:=3 if light else 6
	# Overlapping bombs share a visible splash. Damage queues remain untouched.
	for zone_index in range(a.zones.size()-1,-1,-1):
		var z:Dictionary=a.zones[zone_index]
		if not g.on_screen(z.pos,300): continue
		if z.delay>0: draw_flight(z,false); continue
		var cell:=Vector2i(roundi(z.pos.x/96),roundi(z.pos.y/96))
		if zone_budget<=0 or zone_cells.has(cell): continue
		zone_cells[cell]=true
		zone_budget-=1
		var t:=clampf(z.age/maxf(0.01,z.total),0,1)
		var evolved:bool=g.evolved.has(str(z.weapon))
		if z.kind=="rain":
			draw_rain(z,evolved,cloud_budget>0)
			cloud_budget-=1
		else:
			paint_impact(g,z.pos,z.weapon,t,evolved,z.radius)
			if z.kind=="impact" and t<0.45: g.draw_tetrapod(z.pos,1.25,Color(1,1,1,1-t))
	for id in ["gull_white","gull_dark","gull_union"]:
		if g.upgrades.get(id,0)<=0: continue
		for direction in ([-1,1] if id=="gull_union" else [1]):
			g.draw_item(int(a.stats(id).icon),bird_origin(id,direction),Vector2(100,80+sin(g.elapsed*13)*12),sin(g.elapsed*13)*0.14)
	if g.upgrades.get("wing_union",0)>0:
		var s:Dictionary=a.stats("wing_union")
		if fmod(g.elapsed,s.cooldown+1.0)<=1.0:
			var count:int=s.amount+mini(10,maxi(0,g.upgrades.get("revive",0)-g.revivals_used))
			for n in count:
				var dir:=Vector2.from_angle(g.elapsed*s.speed+TAU*n/count)
				# Flowing overlapping wave crests replace flat triangular beams.
				for segment in (4 if light else 6):
					var distance:float=95+segment*(200 if light else 135)
					sprite(g,3,animation_frame(g.elapsed+segment*0.07),g.player+dir*distance,Vector2(245 if light else 190,maxf(70,s.radius*4.5)),dir.angle(),Color(1,1,1,0.9))
	draw_shield(a)
	draw_heat(a)
	draw_events()
	if evolution_time>0:
		var t:=1-evolution_time/1.2
		paint_impact(g,g.player,evolution_id,t,true,160)
		g.draw_item(int(g.arsenal.stats(evolution_id).icon),g.player+Vector2(0,-130-sin(t*PI)*30),Vector2(90,90),0,Color(1,1,1,minf(1,evolution_time*2)))

func draw_water() -> void:
	var dir:Vector2=g.aim
	for n in (4 if g.presentation.light_effects() else 6):
		var t:float=(n+0.5)/(4 if g.presentation.light_effects() else 6)
		sprite(g,2,animation_frame(g.elapsed+n*0.07),g.player+Vector2(0,-24)+dir*g.water_reach*t,Vector2(130,55+t*90),dir.angle())

func draw_dash() -> void:
	for ghost in g.dash_ghosts:
		g.atlas_draw(g.hero_atlas,int(ghost.index),ghost.pos+Vector2(0,-34),Vector2(108,108),4,2,0,Color(0.3,0.9,1,ghost.life/0.22*0.4))
	if g.dash_time>0: sprite(g,4,animation_frame((0.18-g.dash_time)*3),g.player,Vector2(150,110),g.dash_dir.angle())
	if g.magnet_visual>0: sprite(g,5,animation_frame(1-g.magnet_visual/0.75,false),g.player,Vector2.ONE*220,0,Color(1,1,1,g.magnet_visual/0.75))

func draw_projectile(b: Dictionary,decorate: bool=true) -> void:
	var id:String=b.weapon
	var evolved:bool=g.evolved.has(id)
	var dir:Vector2=b.velocity.normalized()
	var pos:Vector2=b.pos+Vector2(0,-20)
	var size:=maxf(50,float(b.radius)*3.2)*(1.15 if evolved else 1.0)
	if id in ["shell","snack","stone","pearl"]:
		if evolved or decorate: sprite(g,row_for(id,evolved),animation_frame(b.age),pos,Vector2.ONE*size*1.4,dir.angle(),Color(1,1,1,0.85))
		g.draw_item(b.icon,pos,Vector2.ONE*size,b.age*9 if id!="pearl" else 0)
	else: sprite(g,row_for(id,evolved),animation_frame(b.age),pos,Vector2(size*1.7,size*1.25),dir.angle())

func draw_chains(a: RefCounted,light: bool) -> void:
	for stroke in a.strokes:
		if stroke.delay>0: continue
		var t:=clampf(stroke.age/0.28,0,1)
		var origin:Vector2=g.player+stroke.offset
		var angle:float=stroke.dir.angle()+lerpf(-0.8,0.65,t)
		var reach:float=stroke.reach
		var evolved:bool=g.evolved.has("chain")
		sprite(g,5 if evolved else 4,clampi(int(t*8),0,7),origin+stroke.dir*reach*0.5,Vector2(reach*1.65,reach*1.35),angle)
		# Actual links follow the swing, rather than a luminous straight line.
		for n in (3 if light else 5):
			var u:float=(n+1.0)/(4 if light else 6)
			g.draw_item(32,origin+Vector2.from_angle(angle)*reach*u,Vector2(34,34),angle+u*0.4)

func draw_aura(a: RefCounted,_light: bool) -> void:
	if g.upgrades.get("kelp",0)>0:
		var radius:float=a.stats("kelp").radius
		var evolved:bool=g.evolved.has("kelp")
		for n in 4:
			var angle:float=g.elapsed*0.3+n*PI/2
			sprite(g,5 if evolved else 4,animation_frame(g.elapsed+n*0.2),g.player+Vector2.from_angle(angle)*radius*0.65,Vector2.ONE*radius*1.1,angle,Color(0.65,1,0.65,0.65))

func draw_rain(z: Dictionary,evolved: bool,cloud: bool) -> void:
	sprite(g,7 if evolved else 6,animation_frame(z.age),z.pos,Vector2.ONE*z.radius*2.5,0,Color(0.7,0.9,1,0.85))
	if cloud: g.draw_item(35,z.pos+Vector2(0,-110),Vector2(100,78),sin(g.elapsed*4)*0.06)

func draw_shield(a: RefCounted) -> void:
	if a.shield_charges>0:
		var evolved:bool=g.evolved.has("anchor")
		for n in (3 if evolved else 2):
			var angle:float=g.elapsed*0.5+n*TAU/(3 if evolved else 2)
			sprite(g,5 if evolved else 4,animation_frame(g.elapsed+n*0.3),g.player+Vector2(0,-22),Vector2(170,170),angle,Color(1,1,1,0.7))
		g.draw_item(42,g.player+Vector2(0,-112),Vector2(48,48))

func draw_heat(a: RefCounted) -> void:
	if a.heat_visual>0:
		paint_impact(g,g.player,"heat",1-a.heat_visual/0.7,g.evolved.has("heat"),320)
		g.draw_item(37,g.player+Vector2(0,-130),Vector2(200,200),0,Color(1,0.8,0.4,a.heat_visual/0.7))
