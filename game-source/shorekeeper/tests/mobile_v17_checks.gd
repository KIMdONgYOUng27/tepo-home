extends SceneTree
var errors:=0
func _initialize() -> void: call_deferred("run")
func check(ok: bool,message: String) -> void:
	if not ok: errors+=1;push_error("MOBILE17: "+message)
func inspect(node: Node) -> void:
	if node is Label and node.get_meta("card_title",false):
		check(node.get_theme_font("font").get_string_size(node.text,HORIZONTAL_ALIGNMENT_LEFT,-1,node.get_theme_font_size("font_size")).x<=node.size.x,"card title fits a single line")
	if node is Label and node.get_meta("balanced_text",false):
		var size:int=node.get_theme_font_size("font_size")
		var font:Font=node.get_theme_font("font")
		for line in node.text.split("\n"):
			check(font.get_string_size(line,HORIZONTAL_ALIGNMENT_LEFT,-1,size).x<=node.size.x+0.1,"text stays inside its card: "+line)
			check(line.strip_edges().length()!=1,"no lone Korean syllable line: "+line)
		check(font.get_height(size)*node.text.split("\n").size()<=node.size.y+0.1,"all description lines remain visible")
	for child in node.get_children(): inspect(child)
func run() -> void:
	var g=load("res://main.tscn").instantiate()
	root.add_child(g)
	await process_frame
	g.set_process(false);g.persist_results=false;g.sound_enabled=false
	g.start_game();g.enemies.clear();g.pickups.clear();g.chests.clear()
	g.set_meta("mobile_preview",true)
	g.hud.resize_layout(false)
	check(g.hud.compact,"high-density mobile preview uses compact UI independent of backing-buffer height")
	check(bool(g.hud.font.get("multichannel_signed_distance_field")),"handwritten headings use scalable MSDF glyphs")
	check(bool(g.hud.body_font.base_font.get("multichannel_signed_distance_field")),"body font uses scalable MSDF glyphs")
	var server:=TextServerManager.get_primary_interface()
	var weight_tag:=server.name_to_tag("wght")
	check(server.font_get_variation_coordinates(g.hud.body_font.get_rids()[0]).get(weight_tag,100)==500,"rendered font RID uses medium weight, not the variable font's ultra-thin default")
	g.state="levelup"
	for start in range(0,g.catalog.size(),4):
		var options:Array=g.catalog.slice(start,mini(start+4,g.catalog.size()))
		g.hud.show_choices(options)
		await process_frame
		inspect(g.hud.modal)
	g.hud.clear_modal();g.state="running"
	var fx=g.combat_fx
	check(fx.cells.size()==64 and fx.sheet!=null,"shared ocean atlas is initialized along with material atlases")
	check(fx.material_cells.size()==64 and fx.weather_cells.size()==64,"two dedicated 64-frame material/hazard atlases")
	for texture in [fx.materials,fx.weather]:
		var image:Image=texture.get_image()
		check(image.get_pixel(0,0).a==0,"new atlases have transparent outer margins")
		for row in 8:
			var cell:=Vector2i(image.get_width()/8,image.get_height()/8)
			check(hash(image.get_region(Rect2i(Vector2i(0,row)*cell,cell)).get_data())!=hash(image.get_region(Rect2i(Vector2i(3,row)*cell,cell)).get_data()),"each material/hostile row changes actual frame pixels")
	for id in ["chain","shell","snack","stone"]: check(fx.material_row(id,false)!=fx.material_row(id,true),id+" has its own evolved artwork")
	g.hud.show_settings();g.hud.resize_layout()
	check(g.hud.settings_open,"quality/resolution resize preserves the settings panel")
	g.hud.clear_modal();g.state="running"
	g.enemy_shots.clear()
	g.enemy_shots.append({"pos":g.player+Vector2(30,0),"dir":Vector2.LEFT,"life":4.5,"human":false,"age":0.0})
	g.hp=100;g.invulnerable=0
	g.update_enemies(0.05)
	check(g.hp==90 and g.enemy_shots.is_empty(),"visible enemy-shot makeover preserves damage and collision")
	check(fx.hostile_impacts.size()==1,"enemy impact produces visible feedback")
	for n in 50: fx.hostile_impact(g.player)
	check(fx.hostile_impacts.size()<=8,"hostile impact visuals are bounded")
	fx.update(0.5)
	check(fx.hostile_impacts.is_empty(),"hostile impacts expire")
	g.queue_free();await process_frame
	print("MOBILE17: %d errors. All catalog cards, MSDF, material animations, enemy hit consistency and bounded hazards."%errors)
	quit(1 if errors else 0)
