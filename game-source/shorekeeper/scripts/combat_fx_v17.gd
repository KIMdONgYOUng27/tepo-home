extends "res://scripts/combat_fx_v16.gd"

var materials:Texture2D
var weather:Texture2D
var material_cells:Array[Rect2]=[]
var weather_cells:Array[Rect2]=[]
var hostile_impacts:Array[Dictionary]=[]

func _init() -> void:
	super()
	materials=load("res://assets/material-vfx-v17.png")
	weather=load("res://assets/hostile-weather-v17.png")
	for texture in [materials,weather]:
		var target:Array=material_cells if texture==materials else weather_cells
		var cell:=Vector2(texture.get_width()/8.0,texture.get_height()/8.0)
		for row in 8:
			for column in 8: target.append(Rect2(Vector2(column,row)*cell,cell))

func reset() -> void:
	super.reset()
	hostile_impacts.clear()

func update(dt: float) -> void:
	super.update(dt)
	for i in range(hostile_impacts.size()-1,-1,-1):
		hostile_impacts[i].age+=dt
		if hostile_impacts[i].age>=0.35: hostile_impacts.remove_at(i)

func painted(texture: Texture2D,rects: Array[Rect2],row: int,frame: int,pos: Vector2,size: Vector2,angle: float=0,tint: Color=Color.WHITE) -> void:
	if angle!=0:
		g.draw_set_transform(pos,angle)
		g.draw_texture_rect_region(texture,Rect2(-size/2,size),rects[row*8+clampi(frame,0,7)],tint)
		g.draw_set_transform(Vector2.ZERO)
	else: g.draw_texture_rect_region(texture,Rect2(pos-size/2,size),rects[row*8+clampi(frame,0,7)],tint)
	render_count+=1

func material_row(id: String,evolved: bool=false) -> int:
	return int({"chain":0,"shell":2,"snack":4,"stone":6}.get(id,0))+(1 if evolved else 0)

func draw_projectile(b: Dictionary,decorate: bool=true) -> void:
	var id:String=b.weapon
	if id not in ["shell","snack","stone"]:
		super.draw_projectile(b,decorate)
		return
	var evolved:bool=g.evolved.has(id)
	var size:=maxf(64,float(b.radius)*3.4)*(1.15 if evolved else 1.0)
	# The sheet contains the rotation itself; no second icon or geometric trail.
	painted(materials,material_cells,material_row(id,evolved),posmod(int(b.age*18),8),b.pos+Vector2(0,-20),Vector2.ONE*size)

func draw_chains(a: RefCounted,_light: bool) -> void:
	for stroke in a.strokes:
		if stroke.delay>0: continue
		var t:=clampf(stroke.age/0.28,0,1)
		var reach:float=stroke.reach
		var pos:Vector2=g.player+stroke.offset+stroke.dir*reach*0.5
		painted(materials,material_cells,material_row("chain",g.evolved.has("chain")),clampi(int(t*8),0,7),pos,Vector2(reach*1.65,reach*1.25),stroke.dir.angle())

func draw_aura(a: RefCounted,_light: bool) -> void:
	if g.upgrades.get("kelp",0)<=0: return
	var radius:float=a.stats("kelp").radius
	painted(weather,weather_cells,7 if g.evolved.has("kelp") else 6,posmod(int(g.elapsed*12),8),g.player,Vector2.ONE*radius*2.1,0,Color(1,1,1,0.82))

func draw_rain(z: Dictionary,evolved: bool,_cloud: bool) -> void:
	var size:=maxf(135,float(z.radius)*2.3)
	painted(weather,weather_cells,5 if evolved else 4,posmod(int(z.age*14),8),z.pos+Vector2(0,-size*0.25),Vector2.ONE*size,0,Color(1,1,1,0.85))

func draw_shield(a: RefCounted) -> void:
	if a.shield_charges<=0: return
	var evolved:bool=g.evolved.has("anchor")
	painted(materials,material_cells,1 if evolved else 0,posmod(int(g.elapsed*10),8),g.player+Vector2(0,-20),Vector2(175,175),0,Color(1,1,1,0.8))
	g.draw_item(42,g.player+Vector2(0,-112),Vector2(48,48))
	g.draw_string(g.hud.font,g.player+Vector2(28,-102),str(a.shield_charges),HORIZONTAL_ALIGNMENT_LEFT,-1,23,Color("334637"))

func draw_heat(a: RefCounted) -> void:
	if a.heat_visual<=0: return
	var t:float=1-a.heat_visual/0.7
	sprite(g,1,clampi(int(t*8),0,7),g.player,Vector2.ONE*(330+t*330),t*0.5,Color(1,0.72,0.36,1-t))
	g.draw_item(37,g.player+Vector2(0,-130),Vector2(200,200),0,Color(1,0.85,0.5,1-t))

func hostile_impact(pos: Vector2) -> void:
	if hostile_impacts.size()<8 and g.on_screen(pos,100): hostile_impacts.append({"pos":pos,"age":0.0})

func draw_hostiles() -> void:
	# This layer is drawn AFTER friendly attacks, so hazards cannot be hidden by foam.
	for e in g.enemies:
		if e.hp<=0 or e.get("warning",0)<=0 or e.frozen>0 or not g.on_screen(e.pos,100): continue
		var dir:Vector2=(g.player-e.pos).normalized()
		var t:float=clampf(e.warning/0.85,0,1)
		painted(weather,weather_cells,2,clampi(int(t*5),0,7),e.pos+Vector2(0,-20)+dir*30,Vector2(75,75),dir.angle())
	for shot in g.enemy_shots:
		if not g.on_screen(shot.pos,80): continue
		var human:bool=shot.get("human",false)
		var size:=65.0 if human else 58.0
		g.draw_circle(shot.pos,19,Color(0.2,0.06,0.13,0.32))
		painted(weather,weather_cells,1 if human else 0,posmod(int(float(shot.get("age",g.elapsed))*14),8),shot.pos,Vector2(size*1.25,size),shot.dir.angle())
	for impact in hostile_impacts:
		painted(weather,weather_cells,3,clampi(int(impact.age/0.35*8),0,7),impact.pos,Vector2(95,95))
