(() => {
'use strict';
const version = '0.6.1';
const runtime = window.cr_getC2Runtime?.();
if (!runtime || !runtime.types?.t181?.ms?.includes(3076932905641022) || !runtime.types?.t52?.ms?.includes(299515400119485) || !runtime.types?.t43?.ms?.includes(5818209172234415)) throw Error('Runtime MiniDayZ Plus 1.2 incompatível.');
window.MDZ_TRAINER?.close?.();
const catalog = [{"type": "t28", "name": "12cal", "category": "Munições", "sprite": "ammo_12cal", "equip": false}, {"type": "t29", "name": "45acp", "category": "Munições", "sprite": "ammo_45acp", "equip": false}, {"type": "t30", "name": "5x56", "category": "Munições", "sprite": "ammo_5x56", "equip": false}, {"type": "t31", "name": "7x62", "category": "Munições", "sprite": "ammo_7x62", "equip": false}, {"type": "t32", "name": "Apple", "category": "Comida e bebida", "sprite": "apple", "equip": false}, {"type": "t33", "name": "Split Axe", "category": "Ferramentas", "sprite": "axe_red", "equip": true}, {"type": "t34", "name": "Banana", "category": "Comida e bebida", "sprite": "banana", "equip": false}, {"type": "t35", "name": "Bandage", "category": "Medicina", "sprite": "bandage", "equip": false}, {"type": "t36", "name": "Blood bag", "category": "Medicina", "sprite": "blood_bag", "equip": false}, {"type": "t37", "name": "Beans", "category": "Comida e bebida", "sprite": "canned_beans", "equip": false}, {"type": "t38", "name": "Tuna", "category": "Comida e bebida", "sprite": "canned_tuna", "equip": false}, {"type": "t39", "name": "fnx pistol", "category": "Armas", "sprite": "fnx_pistol", "equip": true}, {"type": "t40", "name": "army helmet", "category": "Cabeça", "sprite": "helmet_army", "equip": true}, {"type": "t41", "name": "hard helmet", "category": "Cabeça", "sprite": "helmet_hard", "equip": true}, {"type": "t42", "name": "moto helmet", "category": "Cabeça", "sprite": "helmet_moto", "equip": true}, {"type": "t43", "name": "mountain backpack", "category": "Mochilas e abrigo", "sprite": "mountain_backpack", "equip": true}, {"type": "t44", "name": "mosin nagant", "category": "Armas", "sprite": "mosin_nagant", "equip": true}, {"type": "t45", "name": "m4", "category": "Armas", "sprite": "m4_rifle", "equip": true}, {"type": "t46", "name": "Pipsi", "category": "Comida e bebida", "sprite": "pipsi", "equip": false}, {"type": "t47", "name": "bm16", "category": "Armas", "sprite": "bm16_shotgun", "equip": true}, {"type": "t48", "name": "shirt", "category": "Roupas", "sprite": "shirt_green", "equip": true}, {"type": "t49", "name": "hoodie gray", "category": "Roupas", "sprite": "hoodie_gray", "equip": true}, {"type": "t50", "name": "hunter backpack", "category": "Mochilas e abrigo", "sprite": "hunter_backpack", "equip": true}, {"type": "t51", "name": "Pipe Wrench", "category": "Ferramentas", "sprite": "pipe_wrench", "equip": true}, {"type": "t52", "name": "ak74", "category": "Armas", "sprite": "ak74_rifle", "equip": true}, {"type": "t53", "name": "akm", "category": "Armas", "sprite": "akm_rifle", "equip": true}, {"type": "t54", "name": "aks74u", "category": "Armas", "sprite": "aks74u_rifle", "equip": true}, {"type": "t55", "name": "sks", "category": "Armas", "sprite": "sks_rifle", "equip": true}, {"type": "t56", "name": "magnum", "category": "Armas", "sprite": "magnum_pistol", "equip": true}, {"type": "t57", "name": "5x45", "category": "Munições", "sprite": "ammo_5x45", "equip": false}, {"type": "t58", "name": "7x62x39", "category": "Munições", "sprite": "ammo_7x62x39", "equip": false}, {"type": "t59", "name": "357", "category": "Munições", "sprite": "ammo_357", "equip": false}, {"type": "t60", "name": "Baseball Bat", "category": "Ferramentas", "sprite": "baseball_bat", "equip": true}, {"type": "t61", "name": "gasmask", "category": "Cabeça", "sprite": "gasmask", "equip": true}, {"type": "t62", "name": "moto helmet colored", "category": "Cabeça", "sprite": "helmet_moto_red", "equip": true}, {"type": "t63", "name": "hoodie red", "category": "Roupas", "sprite": "hoodie_red", "equip": true}, {"type": "t64", "name": "shirt gray", "category": "Roupas", "sprite": "shirt_gray", "equip": true}, {"type": "t65", "name": "bulletproof vest", "category": "Coletes", "sprite": "vest_bulletproof", "equip": true}, {"type": "t66", "name": "raincoat", "category": "Roupas", "sprite": "raincoat_blue", "equip": true}, {"type": "t67", "name": "raider jacket", "category": "Roupas", "sprite": "raider_jacket", "equip": true}, {"type": "t68", "name": "Kvas", "category": "Comida e bebida", "sprite": "kvas", "equip": false}, {"type": "t69", "name": "l85", "category": "Armas", "sprite": "l85_rifle", "equip": true}, {"type": "t70", "name": "remington", "category": "Armas", "sprite": "r670_shotgun", "equip": true}, {"type": "t71", "name": "colt pistol", "category": "Armas", "sprite": "fnx_pistol", "equip": true}, {"type": "t72", "name": "baseball cap", "category": "Cabeça", "sprite": "baseball_cap", "equip": true}, {"type": "t73", "name": "ushanka", "category": "Cabeça", "sprite": "ushanka", "equip": true}, {"type": "t74", "name": "balaklava", "category": "Cabeça", "sprite": "balaklava", "equip": true}, {"type": "t75", "name": "beret", "category": "Cabeça", "sprite": "beret_red", "equip": true}, {"type": "t76", "name": "warm hat", "category": "Cabeça", "sprite": "warm_hat", "equip": true}, {"type": "t77", "name": "cloak", "category": "Roupas", "sprite": "cloak_brown", "equip": true}, {"type": "t78", "name": "gorka jacket", "category": "Roupas", "sprite": "gorka_jacket", "equip": true}, {"type": "t79", "name": "assault vest", "category": "Coletes", "sprite": "razgruz", "equip": true}, {"type": "t80", "name": "Batterie", "category": "Utilidades", "sprite": "batteries", "equip": false}, {"type": "t81", "name": "Matches", "category": "Utilidades", "sprite": "matches", "equip": false}, {"type": "t82", "name": "Campfire", "category": "Utilidades", "sprite": "campfire_off", "equip": false}, {"type": "t83", "name": "jeans", "category": "Roupas", "sprite": "jeans", "equip": true}, {"type": "t84", "name": "tshirt", "category": "Roupas", "sprite": "tshirt", "equip": true}, {"type": "t86", "name": "sportpants", "category": "Roupas", "sprite": "sportpants", "equip": true}, {"type": "t87", "name": "workpants", "category": "Roupas", "sprite": "workpants", "equip": true}, {"type": "t88", "name": "high capacity vest", "category": "Coletes", "sprite": "razgruz_big", "equip": true}, {"type": "t89", "name": "press vest", "category": "Coletes", "sprite": "vest_press", "equip": true}, {"type": "t90", "name": "gorka pants", "category": "Roupas", "sprite": "gorka_pants", "equip": true}, {"type": "t91", "name": "paramedic jacket", "category": "Roupas", "sprite": "paramedic_jacket", "equip": true}, {"type": "t92", "name": "headtorch", "category": "Cabeça", "sprite": "headlamp", "equip": true}, {"type": "t93", "name": "Crowbar", "category": "Ferramentas", "sprite": "crowbar", "equip": true}, {"type": "t94", "name": "Fireaxe", "category": "Ferramentas", "sprite": "fireaxe", "equip": true}, {"type": "t95", "name": "taloon backpack", "category": "Mochilas e abrigo", "sprite": "taloon_backpack", "equip": true}, {"type": "t96", "name": "school backpack", "category": "Mochilas e abrigo", "sprite": "school_backpack", "equip": true}, {"type": "t97", "name": "welding mask", "category": "Cabeça", "sprite": "welding_mask", "equip": true}, {"type": "t98", "name": "cowboy hat", "category": "Cabeça", "sprite": "cowboy_hat", "equip": true}, {"type": "t99", "name": "gorka helmet", "category": "Cabeça", "sprite": "gorka_helmet", "equip": true}, {"type": "t100", "name": "orel jacket", "category": "Roupas", "sprite": "orel_jacket", "equip": true}, {"type": "t101", "name": "orel pants", "category": "Roupas", "sprite": "orel_pants", "equip": true}, {"type": "t102", "name": "paramedic pants", "category": "Roupas", "sprite": "paramedic_pants", "equip": true}, {"type": "t103", "name": "improvised bag", "category": "Mochilas e abrigo", "sprite": "improvised_bag", "equip": true}, {"type": "t104", "name": "improvised backpack", "category": "Mochilas e abrigo", "sprite": "improvised_backpack", "equip": true}, {"type": "t105", "name": "nv goggles", "category": "Cabeça", "sprite": "helmet_nvg", "equip": true}, {"type": "t106", "name": "police hat", "category": "Cabeça", "sprite": "police_hat", "equip": true}, {"type": "t107", "name": "wood piles", "category": "Utilidades", "sprite": "wood_piles", "equip": false}, {"type": "t108", "name": "civilian tent", "category": "Mochilas e abrigo", "sprite": "civilian_tent", "equip": true}, {"type": "t109", "name": "improvised bow", "category": "Armas", "sprite": "improvised_bow", "equip": true}, {"type": "t110", "name": "crossbow", "category": "Armas", "sprite": "crossbow", "equip": true}, {"type": "t111", "name": "svd", "category": "Armas", "sprite": "svd_rifle", "equip": true}, {"type": "t112", "name": "mp5", "category": "Armas", "sprite": "mp5_smg", "equip": true}, {"type": "t113", "name": "glock", "category": "Armas", "sprite": "glock_pistol", "equip": true}, {"type": "t114", "name": "sawed izh", "category": "Armas", "sprite": "sawed_izh", "equip": true}, {"type": "t115", "name": "fncal", "category": "Armas", "sprite": "fncal_rifle", "equip": true}, {"type": "t116", "name": "rpk", "category": "Armas", "sprite": "rpk_rifle", "equip": true}, {"type": "t117", "name": "ump", "category": "Armas", "sprite": "mp5_smg", "equip": true}, {"type": "t118", "name": "sawed mosin", "category": "Armas", "sprite": "sawed_mosin", "equip": true}, {"type": "t119", "name": "molle vest", "category": "Coletes", "sprite": "razgruz_big", "equip": true}, {"type": "t120", "name": "helm", "category": "Cabeça", "sprite": "greathelm", "equip": true}, {"type": "t121", "name": "sweater", "category": "Roupas", "sprite": "sweater", "equip": true}, {"type": "t122", "name": "rare colt pistol", "category": "Armas", "sprite": "rare_colt_pistol", "equip": true}, {"type": "t123", "name": "mac10", "category": "Armas", "sprite": "mac10_pistol", "equip": true}, {"type": "t124", "name": "saiga", "category": "Armas", "sprite": "saiga_shotgun", "equip": true}, {"type": "t125", "name": "aug", "category": "Armas", "sprite": "aug_rifle", "equip": true}, {"type": "t126", "name": "sawed repeater", "category": "Armas", "sprite": "sawed_mosin", "equip": true}, {"type": "t127", "name": "Edrink", "category": "Comida e bebida", "sprite": "edrink", "equip": false}, {"type": "t128", "name": "Shroom", "category": "Comida e bebida", "sprite": "shroom", "equip": false}, {"type": "t129", "name": "groza", "category": "Armas", "sprite": "groza_rifle", "equip": true}, {"type": "t130", "name": "vss", "category": "Armas", "sprite": "vss_rifle", "equip": true}, {"type": "t131", "name": "sv98", "category": "Armas", "sprite": "sv98_rifle", "equip": true}, {"type": "t132", "name": "madsen", "category": "Armas", "sprite": "madsen_mg", "equip": true}, {"type": "t133", "name": "bizon", "category": "Armas", "sprite": "bizon_smg", "equip": true}, {"type": "t134", "name": "soviet vest", "category": "Coletes", "sprite": "razgruz_big", "equip": true}, {"type": "t135", "name": "crosshair long", "category": "Acessórios", "sprite": "crosshair_long", "equip": false}, {"type": "t136", "name": "claymore", "category": "Utilidades", "sprite": "claymore_item", "equip": false}, {"type": "t137", "name": "9x18", "category": "Munições", "sprite": "ammo_9x18", "equip": false}, {"type": "t138", "name": "9x39", "category": "Munições", "sprite": "ammo_9x39", "equip": false}, {"type": "t139", "name": "pb pistol", "category": "Armas", "sprite": "fnx_pistol", "equip": true}, {"type": "t140", "name": "pm pistol", "category": "Armas", "sprite": "fnx_pistol", "equip": true}, {"type": "t141", "name": "fartuk", "category": "Coletes", "sprite": "fartuk", "equip": true}, {"type": "t142", "name": "barsetka", "category": "Mochilas e abrigo", "sprite": "barsetka", "equip": true}, {"type": "t143", "name": "an94", "category": "Armas", "sprite": "ak74_rifle", "equip": true}, {"type": "t144", "name": "pilothelm", "category": "Cabeça", "sprite": "pilot_helmet", "equip": true}, {"type": "t145", "name": "deagle pistol", "category": "Armas", "sprite": "deagle_pistol", "equip": true}, {"type": "t146", "name": "chigur", "category": "Armas", "sprite": "chigur_shotgun", "equip": true}, {"type": "t147", "name": "hoodie red true", "category": "Roupas", "sprite": "hoodie_red_true", "equip": true}, {"type": "t148", "name": "m16", "category": "Armas", "sprite": "m4_rifle", "equip": true}, {"type": "t149", "name": "vector", "category": "Armas", "sprite": "mp5_smg", "equip": true}, {"type": "t191", "name": "shovel", "category": "Ferramentas", "sprite": "shovel", "equip": true}, {"type": "t195", "name": "Tactical bacon", "category": "Comida e bebida", "sprite": "tactical_bacon", "equip": false}, {"type": "t200", "name": "Spite", "category": "Comida e bebida", "sprite": "spite", "equip": false}, {"type": "t201", "name": "Rice", "category": "Comida e bebida", "sprite": "rice", "equip": false}, {"type": "t202", "name": "Tomato", "category": "Comida e bebida", "sprite": "tomato", "equip": false}, {"type": "t264", "name": "Flare", "category": "Utilidades", "sprite": "flare", "equip": false}, {"type": "t266", "name": "F1 grenade", "category": "Utilidades", "sprite": "f1_grenade", "equip": false}, {"type": "t285", "name": "Whiskey", "category": "Comida e bebida", "sprite": "whiskey", "equip": false}, {"type": "t295", "name": "Rags", "category": "Medicina", "sprite": "rags", "equip": false}, {"type": "t297", "name": "berries red", "category": "Comida e bebida", "sprite": "berries_red", "equip": false}, {"type": "t298", "name": "Vitamins", "category": "Medicina", "sprite": "vitamins", "equip": false}, {"type": "t299", "name": "saline bag", "category": "Medicina", "sprite": "saline_bag", "equip": false}, {"type": "t365", "name": "Nota-cola", "category": "Comida e bebida", "sprite": "notacola", "equip": false}, {"type": "t366", "name": "Pepper", "category": "Comida e bebida", "sprite": "bell_pepper", "equip": false}, {"type": "t367", "name": "Squash", "category": "Comida e bebida", "sprite": "squash", "equip": false}, {"type": "t368", "name": "Orange", "category": "Comida e bebida", "sprite": "orange", "equip": false}, {"type": "t369", "name": "Heatpack", "category": "Medicina", "sprite": "heatpack", "equip": false}, {"type": "t370", "name": "Sewing kit", "category": "Utilidades", "sprite": "sewingkit", "equip": false}, {"type": "t376", "name": "Tape", "category": "Utilidades", "sprite": "duct_tape", "equip": false}, {"type": "t377", "name": "ashwood stick", "category": "Utilidades", "sprite": "ashwood_stick", "equip": false}, {"type": "t378", "name": "burlap sack", "category": "Utilidades", "sprite": "burplap_sack", "equip": false}, {"type": "t379", "name": "weapon cleaning kit", "category": "Utilidades", "sprite": "cleaning_kit", "equip": false}, {"type": "t380", "name": "morphine", "category": "Medicina", "sprite": "morphine", "equip": false}, {"type": "t381", "name": "tetracycline", "category": "Medicina", "sprite": "tetracycline", "equip": false}, {"type": "t382", "name": "papers", "category": "Utilidades", "sprite": "papers", "equip": false}, {"type": "t383", "name": "rope", "category": "Utilidades", "sprite": "rope", "equip": false}, {"type": "t384", "name": "wood sticks", "category": "Utilidades", "sprite": "wood_sticks", "equip": false}, {"type": "t385", "name": "tomato seeds pack", "category": "Utilidades", "sprite": "tomato_seeds_pack", "equip": false}, {"type": "t386", "name": "pepper seeds", "category": "Utilidades", "sprite": "pepper_seeds_pack", "equip": false}, {"type": "t390", "name": "hunter knife", "category": "Utilidades", "sprite": "knife_hunter", "equip": false}, {"type": "t391", "name": "Butcher knife", "category": "Utilidades", "sprite": "knife_butcher", "equip": false}, {"type": "t392", "name": "Army knife", "category": "Utilidades", "sprite": "knife_army", "equip": false}, {"type": "t393", "name": "Crafted Arrows", "category": "Utilidades", "sprite": "handmade_arrows", "equip": false}, {"type": "t396", "name": "Composite Arrows", "category": "Utilidades", "sprite": "composite_arrows", "equip": false}, {"type": "t443", "name": "Fueltank", "category": "Utilidades", "sprite": "fueltank", "equip": false}, {"type": "t444", "name": "22lr", "category": "Munições", "sprite": "ammo_22lr", "equip": false}, {"type": "t445", "name": "Landmine", "category": "Utilidades", "sprite": "landmine", "equip": false}, {"type": "t446", "name": "Beartrap", "category": "Utilidades", "sprite": "beartrap", "equip": false}, {"type": "t447", "name": "Toolbox", "category": "Utilidades", "sprite": "toolbox", "equip": false}, {"type": "t448", "name": "Raw steak", "category": "Comida e bebida", "sprite": "raw_steak", "equip": false}, {"type": "t449", "name": "Cooked steak", "category": "Comida e bebida", "sprite": "cooked_steak", "equip": false}, {"type": "t450", "name": "Waterbottle", "category": "Comida e bebida", "sprite": "waterbottle", "equip": false}, {"type": "t451", "name": "Canteen", "category": "Comida e bebida", "sprite": "canteen", "equip": false}, {"type": "t452", "name": "Nuko-cola", "category": "Comida e bebida", "sprite": "nukacola", "equip": false}, {"type": "t453", "name": "hunter pants", "category": "Roupas", "sprite": "hunter_pants", "equip": true}, {"type": "t454", "name": "sporter", "category": "Armas", "sprite": "sporter_rifle", "equip": true}, {"type": "t455", "name": "amphibia", "category": "Armas", "sprite": "amphibia", "equip": true}, {"type": "t456", "name": "repeater", "category": "Armas", "sprite": "repeater_rifle", "equip": true}, {"type": "t457", "name": "tortilla backpack", "category": "Mochilas e abrigo", "sprite": "hunter_backpack", "equip": true}, {"type": "t458", "name": "dress", "category": "Roupas", "sprite": "dress", "equip": true}, {"type": "t459", "name": "down jacket", "category": "Roupas", "sprite": "down_jacket", "equip": true}, {"type": "t460", "name": "tracksuit", "category": "Roupas", "sprite": "sport_jacket", "equip": true}, {"type": "t461", "name": "hunter jacket", "category": "Roupas", "sprite": "hunter_jacket", "equip": true}, {"type": "t462", "name": "bandana", "category": "Cabeça", "sprite": "bandana", "equip": true}, {"type": "t463", "name": "Pickaxe", "category": "Ferramentas", "sprite": "pickaxe", "equip": true}, {"type": "t464", "name": "Sledgehammer", "category": "Ferramentas", "sprite": "sledgehammer", "equip": true}, {"type": "t465", "name": "Pitchfork", "category": "Ferramentas", "sprite": "pitchfork", "equip": true}, {"type": "t564", "name": "squash seeds pack", "category": "Utilidades", "sprite": "squash_seeds_pack", "equip": false}, {"type": "t566", "name": "9mm", "category": "Munições", "sprite": "ammo_9mm", "equip": false}, {"type": "t570", "name": "Barbedwire", "category": "Utilidades", "sprite": "barbedwire", "equip": false}, {"type": "t619", "name": "R Raw steak", "category": "Comida e bebida", "sprite": "raw_rabbit_steak", "equip": false}, {"type": "t620", "name": "R Cooked steak", "category": "Comida e bebida", "sprite": "cooked_rabbit_steak", "equip": false}, {"type": "t646", "name": "berries blue", "category": "Comida e bebida", "sprite": "berries_blue", "equip": false}, {"type": "t647", "name": "berries yellow", "category": "Comida e bebida", "sprite": "berries_yellow", "equip": false}, {"type": "t704", "name": "Radio", "category": "Utilidades", "sprite": "radio_item", "equip": false}, {"type": "t762", "name": "crosshair rds", "category": "Acessórios", "sprite": "crosshair_rds", "equip": false}, {"type": "t763", "name": "crosshair pu", "category": "Acessórios", "sprite": "crosshair_pu", "equip": false}, {"type": "t764", "name": "crosshair pso", "category": "Acessórios", "sprite": "crosshair_pso", "equip": false}, {"type": "t765", "name": "crosshair acog", "category": "Acessórios", "sprite": "crosshair_acog", "equip": false}, {"type": "t766", "name": "silencer east", "category": "Acessórios", "sprite": "silencer_east", "equip": false}, {"type": "t767", "name": "silencer nato", "category": "Acessórios", "sprite": "silencer_nato", "equip": false}, {"type": "t770", "name": "hacksaw", "category": "Utilidades", "sprite": "hacksaw", "equip": false}, {"type": "t773", "name": "bandolier", "category": "Acessórios", "sprite": "bandolier", "equip": false}, {"type": "t775", "name": "sword", "category": "Ferramentas", "sprite": "sword", "equip": true}, {"type": "t799", "name": "pan", "category": "Ferramentas", "sprite": "pan", "equip": true}, {"type": "t814", "name": "Spinning", "category": "Utilidades", "sprite": "spinning", "equip": false}, {"type": "t837", "name": "Spinning", "category": "Utilidades", "sprite": "fishing_rod", "equip": false}, {"type": "t838", "name": "Case", "category": "Utilidades", "sprite": "quest_case", "equip": false}, {"type": "t839", "name": "ammobelt quickdraw", "category": "Acessórios", "sprite": "quickdraw_grip", "equip": false}, {"type": "t840", "name": "MRE", "category": "Comida e bebida", "sprite": "mre", "equip": false}, {"type": "t841", "name": "silencer choke", "category": "Acessórios", "sprite": "choke_bor", "equip": false}, {"type": "t842", "name": "herring", "category": "Comida e bebida", "sprite": "fish_herring", "equip": false}, {"type": "t843", "name": "salmon", "category": "Comida e bebida", "sprite": "fish_salmon", "equip": false}, {"type": "t844", "name": "ruff", "category": "Comida e bebida", "sprite": "fish_ruff", "equip": false}, {"type": "t845", "name": "perch", "category": "Comida e bebida", "sprite": "fish_perch", "equip": false}, {"type": "t846", "name": "fish filet big", "category": "Comida e bebida", "sprite": "fish_filet_big", "equip": false}, {"type": "t847", "name": "fish filet small", "category": "Comida e bebida", "sprite": "fish_filet_small", "equip": false}, {"type": "t903", "name": "Molotov", "category": "Utilidades", "sprite": "molotov_cocktail", "equip": false}, {"type": "t926", "name": "Flaregun", "category": "Utilidades", "sprite": "flaregun", "equip": false}, {"type": "t927", "name": "308", "category": "Munições", "sprite": "ammo_308", "equip": false}, {"type": "t941", "name": "m203", "category": "Munições", "sprite": "ammo_m203", "equip": false}, {"type": "t942", "name": "gp25", "category": "Munições", "sprite": "ammo_gp25", "equip": false}, {"type": "t943", "name": "ammo 308", "category": "Acessórios", "sprite": "m203", "equip": false}, {"type": "t944", "name": "ammo 308", "category": "Acessórios", "sprite": "gp25", "equip": false}, {"type": "t948", "name": "IVkit", "category": "Medicina", "sprite": "ivkit", "equip": false}, {"type": "t962", "name": "katana", "category": "Ferramentas", "sprite": "katana", "equip": true}, {"type": "t963", "name": "Sharpstone", "category": "Utilidades", "sprite": "sharper_stone", "equip": false}, {"type": "t966", "name": "AK grip", "category": "Acessórios", "sprite": "ak_grip", "equip": false}, {"type": "t967", "name": "Rail grip", "category": "Acessórios", "sprite": "rail_grip", "equip": false}, {"type": "t968", "name": "Adrenaline syringe", "category": "Medicina", "sprite": "adrenaline_syringe", "equip": false}, {"type": "t969", "name": "Map notes", "category": "Utilidades", "sprite": "map_notes", "equip": false}, {"type": "t988", "name": "berries black", "category": "Comida e bebida", "sprite": "berries_black", "equip": false}, {"type": "t989", "name": "Book", "category": "Utilidades", "sprite": "survivor_book", "equip": false}, {"type": "t994", "name": "Tent", "category": "Utilidades", "sprite": "hesco_item", "equip": false}, {"type": "t1011", "name": "Plast", "category": "Utilidades", "sprite": "plast", "equip": false}, {"type": "t1012", "name": "SmokeGrenade", "category": "Utilidades", "sprite": "smokegrenade", "equip": false}, {"type": "t1013", "name": "Cigarets", "category": "Utilidades", "sprite": "cigarets", "equip": false}, {"type": "t1014", "name": "Beer", "category": "Comida e bebida", "sprite": "beer", "equip": false}, {"type": "t1015", "name": "Epoxy", "category": "Utilidades", "sprite": "epoxy", "equip": false}, {"type": "t1016", "name": "Fertilizer", "category": "Utilidades", "sprite": "fertilizer", "equip": false}, {"type": "t1017", "name": "LaserSight", "category": "Acessórios", "sprite": "lasersight", "equip": false}, {"type": "t1018", "name": "Lighter", "category": "Utilidades", "sprite": "lighter", "equip": false}, {"type": "t1027", "name": "Keycard", "category": "Utilidades", "sprite": "keycard", "equip": false}];
const rt = () => window.cr_getC2Runtime();
const capacities = {t43:7,t457:6,t461:3,t101:2,t458:1,t84:0,t63:2,t86:1,t102:2,t459:2};
const configs = [
 {refs:[9820044512297320,1288562469945778], arrays:['t228','t236'], owners:[483271616879238,7894788630274932]},
 {refs:[4096103616179174,2043121732654031], arrays:['t194','t235'], owners:[4248647969661714,7149258363015931]},
 {refs:[5818209172234415,7535337800819293], arrays:['t198','t234'], owners:[9211135786455652,7224102553414661]}
];
function spawn(id, qty=1, options={}) {
 if(typeof qty==='object'){options=qty;qty=options.quantity??1;}
 const r=rt(), p=r?.types?.t181?.q?.[0], t=r?.types?.[id];
 const entry=catalog.find(i=>i.type===id);
 if(!p || !r.wa || !Number.isFinite(p.x)||!Number.isFinite(p.y)) throw Error('Entre na partida.');
 if(!entry || !t?.be || t.R) throw Error('Item indisponível.');
 if(!Number.isInteger(qty)||qty<1||qty>10) throw Error('Quantidade: 1 a 10.');
 const layer=r.wa.ua.find(l=>l.Ba===1935936825016508 && l.name==='items_on_ground');
 if(!layer) throw Error('Camada de loot não encontrada.');
 const cfg=configs.find(c=>c.refs.every(s=>t.ms.includes(s)));
 const slots=options.slots??capacities[id];
 if(entry.category==='Coletes'||t.ms.includes(8125828935604742)) throw Error('Coletes: armazenamento ainda não validado.');
 if(cfg && (!Number.isInteger(slots)||slots<0||slots>7)) throw Error('Capacidade não mapeada. Informe slots explicitamente apenas em teste controlado.');
 const rounds=options.rounds??30, condition=options.condition??100;
 const ammo=entry.category==='Munições';
 const ai=t.ms.indexOf(2132993956830356), ci=t.ms.indexOf(3761387820644486);
 if(ammo&&(ai<0||!Number.isInteger(rounds)||rounds<1||rounds>100)) throw Error('Munição: 1 a 100.');
 if(!Number.isFinite(condition)||condition<1||condition>100) throw Error('Durabilidade: 1 a 100.');
 const ats=cfg?cfg.arrays.map(k=>r.types[k]):[];
 if(ats.some((a,j)=>!a?.be||a.ja.hh||!a.ms.includes(cfg.owners[j]))) throw Error('Array auxiliar incompatível.');
 const out=[], created=[];
 try{
  for(let i=0;i<qty;i++){
   const a=2*Math.PI*i/qty, obj=r.Yn(t,layer,p.x+30*Math.cos(a),p.y+30*Math.sin(a));
   if(!obj) throw Error('Falha ao criar item.');
   created.push(obj);
   if(ci>=0)obj.cc[ci]=condition;
   if(ammo)obj.cc[ai]=rounds;
   if(cfg){
    for(let j=0;j<2;j++){
     const ar=r.Yn(ats[j],null,0,0);
     if(!ar)throw Error('Falha ao criar array.');
     created.push(ar);
     ar.cc[ats[j].ms.indexOf(cfg.owners[j])]=obj.uid;
     ar.La({size:slots?[slots,1,1]:[0,0,0],data:Array.from({length:slots},()=>[[0]])});
     if(r.zt(ar).data?.size?.[0]!==slots)throw Error('Dimensão incorreta.');
     obj.cc[t.ms.indexOf(cfg.refs[j])]=ar.uid;
    }
   }
   out.push({uid:obj.uid,type:id,slots:cfg?slots:null,rounds:ammo?rounds:null,condition:ci>=0?condition:null});
  }
  r.Hc(); console.table(out);return out;
 }catch(e){
  // Do not delete unrelated objects or modify existing inventory.
  for(const obj of created.reverse())if(r.tj(obj.uid)===obj)r.$e(obj);
  r.Hc();throw e;
 }
}

const statIds={vida:3076932905641022,fome:4689448863196627,sede:5285210727440856,temperatura:2526634422429725};
const locks=new Set();
function player(){const r=rt(),p=r?.types?.t181?.q?.[0];if(!p||!r.wa?.ua?.includes(p.C))throw Error('Entre na partida.');return p;}
function stat(name,value){const p=player(),i=p.type.ms.indexOf(statIds[name]);if(i<0)throw Error('Atributo desconhecido.');if(value===undefined)return p.cc[i];if(!Number.isFinite(value)||value<1||value>100)throw Error('Valor: 1 a 100.');p.cc[i]=value;return p.cc[i];}
function repair(){const r=rt(),p=player();let n=0;for(const t of r.S){if(t.R)continue;const i=t.ms?.indexOf(3761387820644486);if(!(i>=0))continue;for(const o of t.q){if(!['player_clothing','player_weapons'].includes(o.C?.name)||o.cc[0]!==1)continue;if(Math.hypot(o.x-p.x,o.y-p.y)>50)continue;o.cc[i]=100;n++;}}return n;}
const vehicleModels={"UAZ":{"base":"t809","sprite":"t808","states":[{"uid":145238,"ex":{"solidEnabled":true},"ivs":{"497468541188676":1,"841989093304434":600,"711409118447199":800,"208046484330165":50,"910839271756526":150,"306246125546186":0,"463052890361899":0,"733530153246400":0,"344953796540836":0,"323839425171519":0,"297752982252203":0},"w":{"x":12376.176103613912,"y":8120.468811372178,"w":66,"h":31,"l":1192918617920309,"zi":6,"a":4.71238898038469,"hY":0.40625,"v":false},"behs":{"460768465124680":{"ignoreInput":false,"enabled":true,"s":0,"a":4.71238898038469,"m":4.71238898038469,"maxspeed":350,"acc":200,"dec":300,"steerSpeed":3.9269908169872414,"driftRecover":3.2288591161895095,"friction":0.9,"lastx":12376.176103613912,"lasty":8120.468811372178,"lastAngle":4.71238898038469}},"data":{"a":569404940976560,"f":0,"cas":5,"fs":0,"ar":0,"at":0,"rt":0}},{"uid":145239,"w":{"x":12376.176103613912,"y":8120.468811372178,"w":59,"h":65,"l":1192918617920309,"zi":7,"hX":0.3389830589294434,"hY":0.446153849363327},"behs":{"749335673644668":{"uid":145238,"pa":-4.71238898038469,"pd":0,"msa":0,"tsa":4.71238898038469,"lka":0,"m":1}},"data":{"a":137676845338303,"f":9,"cas":0,"fs":0,"ar":0,"at":143.26159999999777,"rt":0}}]},"Volga":{"base":"t815","sprite":"t816","states":[{"uid":145243,"ex":{"solidEnabled":true},"ivs":{"497468541188676":2,"841989093304434":350,"711409118447199":550,"208046484330165":25,"910839271756526":100,"306246125546186":0,"463052890361899":0,"733530153246400":0,"344953796540836":0,"323839425171519":0,"297752982252203":0},"w":{"x":12399.7151337244,"y":9311.074317479693,"w":79,"h":35,"l":1192918617920309,"zi":9,"a":1.5707963267948966,"hX":0.5056179761886597,"hY":0.4000000059604645,"v":false},"behs":{"460768465124680":{"ignoreInput":false,"enabled":true,"s":0,"a":1.5707963267948966,"m":1.5707963267948966,"maxspeed":350,"acc":200,"dec":300,"steerSpeed":2.6179938779914944,"driftRecover":3.2288591161895095,"friction":0.9,"lastx":12399.7151337244,"lasty":9311.074317479693,"lastAngle":1.5707963267948966}},"data":{"a":808034948432032,"f":0,"cas":5,"fs":0,"ar":0,"at":0,"rt":0}},{"uid":145244,"w":{"x":12399.7151337244,"y":9311.074317479693,"w":56,"h":72,"l":1192918617920309,"zi":10,"hX":0.3928571343421936,"hY":0.4583333432674408},"behs":{"836582235231396":{"uid":145243,"pa":-1.5707963267948966,"pd":0,"msa":0,"tsa":1.5707963267948966,"lka":0,"m":1}},"data":{"a":309550941088995,"f":3,"cas":0,"fs":0,"ar":0,"at":143.26159999999777,"rt":0}}]}};
const trackedVehicles=new Map();
function vehicle(name){
 if(name==='Hammer')return hammer();
 const r=rt(),p=player(),m=vehicleModels[name];if(!m)throw Error('Veículo não suportado.');
 const layer=r.wa.ua.find(l=>l.Ba===1192918617920309),t=r.types[m.base];
 if(!layer||!t?.be||!t.oc||t.sd?.length!==2||t.sd.some(x=>!x.be))throw Error('Container incompatível.');
 const original=t.q.find(v=>v.C===layer&&v.siblings?.length===1&&!trackedVehicles.has(v.uid));
 const states=original?[original,...original.siblings].map(o=>structuredClone(r.zt(o))):structuredClone(m.states);
 const x=p.x+110,y=p.y,base=r.Yn(t,layer,x,y);if(!base)throw Error('Falha ao criar veículo.');r.Hc();
 try{const sprite=base.siblings?.find(o=>o.type.name===m.sprite);if(!sprite)throw Error('Sprite ausente.');
 const members=[base,sprite],map=new Map(states.map((s,i)=>[s.uid,members[i].uid]));
 for(let i=0;i<2;i++){const o=members[i],s=states[i];s.uid=o.uid;s.w.x=x;s.w.y=y;s.w.zi=o.ge();s.w.l=layer.Ba;
 for(const b of Object.values(s.behs||{})){if(map.has(b.uid))b.uid=map.get(b.uid);if('lastx'in b)b.lastx=x;if('lasty'in b)b.lasty=y;if('s'in b)b.s=0;}r.$o(o,s);}
 for(const o of members)for(const b of o.da||[])b.ue?.();
 trackedVehicles.set(base.uid,base);restoreVehicle(base);return members.map(o=>({uid:o.uid,type:o.type.name,x:o.x,y:o.y}));
 }catch(e){trackedVehicles.delete(base.uid);r.$e(base);r.Hc();throw e;}}
function restoreVehicle(v){v.cc[1]=v.cc[2];v.cc[3]=v.cc[4];}
function vehicleList(){return [...trackedVehicles].filter(([uid,v])=>rt().tj(uid)===v).map(([uid,v])=>({uid,type:v.type.name,condition:v.cc[1],maxCondition:v.cc[2],fuel:v.cc[3],maxFuel:v.cc[4]}));}
function selectVehicle(){const r=rt(),p=player();const v=['t809','t815','t920'].flatMap(id=>r.types[id]?.q||[]).filter(v=>v.C===r.wa.Bo(1192918617920309)).sort((a,b)=>Math.hypot(a.x-p.x,a.y-p.y)-Math.hypot(b.x-p.x,b.y-p.y))[0];if(!v||Math.hypot(v.x-p.x,v.y-p.y)>150)throw Error('Nenhum veículo compatível a até 150 unidades.');trackedVehicles.set(v.uid,v);return v;}
const ammoCaps={t52:30};
const firearmIds=new Set(catalog.filter(i=>i.category==='Armas'&&i.equip).map(i=>i.type));
function equippedGuns(){const r=rt(),p=player();return [...firearmIds].flatMap(id=>r.types[id]?.q||[]).filter(w=>w.C?.name==='player_weapons'&&w.cc?.[0]===1&&Math.hypot(w.x-p.x,w.y-p.y)<50&&w.type.ms.includes(299515400119485));}
function ammoCapacity(id,cap){if(!firearmIds.has(id)||!Number.isInteger(cap)||cap<1||cap>200)throw Error('Arma ou capacidade inválida.');ammoCaps[id]=cap;return cap;}
function learnAmmo(){const guns=equippedGuns();let n=0;for(const w of guns){const v=w.cc[w.type.ms.indexOf(299515400119485)];if(Number.isInteger(v)&&v>0&&v<=200){ammoCapacity(w.type.name,v);n++;}}return n;}
function infiniteAmmo(){for(const w of equippedGuns()){const cap=ammoCaps[w.type.name];if(cap)w.cc[w.type.ms.indexOf(299515400119485)]=cap;}}
// Plus 1.2 AltMove fields and their names in the native save format.
const movementFields = { M: 'dx', L: 'dy', Za: 'maxspeed', za: 'acc', Bb: 'dec' };
let speedFactor = 1;
let speedHook = null;

function playerMovement() {
  const r = rt(), player = r?.types?.t181?.q?.[0];
  if (!player || !r.wa?.ua?.includes(player.C)) return null;
  const pin = player.da.find(b => b.type.Ba === 7377280982047174);
  const uid = pin?.Fa?.().uid;
  const base = uid >= 0 ? r.tj(uid) : null;
  if (!base || base.type !== r.types.t193 || !r.wa.ua.includes(base.C)) return null;
  const movement = base.da.find(b => b.type.Ba === 5840361633569422);
  if (!movement) throw Error('Comportamento de movimento do personagem indisponível.');
  return movement;
}

function releaseSpeed() {
  if (!speedHook) return;
  const { behavior, tick, original, hadOwnTick } = speedHook;
  if (behavior.ya === tick) {
    if (hadOwnTick) behavior.ya = original;
    else delete behavior.ya;
  }
  speedHook = null;
}

function bindSpeed(behavior) {
  if (speedHook?.behavior === behavior) return;
  releaseSpeed();
  if (!behavior) return; // The player can disappear briefly between layouts.
  const saved = behavior.Fa?.();
  if (typeof behavior.ya !== 'function' || !saved || Object.entries(movementFields).some(
    ([field, name]) => !Number.isFinite(saved[name]) || saved[name] !== behavior[field]
  )) throw Error('Movimento incompatível com esta versão do jogo.');

  // Only the native movement tick sees scaled units. Input, events and saves use native values.
  const scaled = new Proxy(behavior, {
    get(target, key) {
      return Object.hasOwn(movementFields, key) ? target[key] * speedFactor : target[key];
    },
    set(target, key, value) {
      return Reflect.set(target, key, Object.hasOwn(movementFields, key) ? value / speedFactor : value);
    }
  });
  const hook = { behavior, original: behavior.ya, hadOwnTick: Object.hasOwn(behavior, 'ya'), peak: 0 };
  hook.tick = function () {
    const base = behavior.j, x = base.x, y = base.y;
    const result = hook.original.call(scaled);
    const dt = behavior.b.Id(base);
    if (dt > 0) hook.peak = Math.max(hook.peak, Math.hypot(base.x - x, base.y - y) / dt);
    return result;
  };
  behavior.ya = hook.tick;
  speedHook = hook;
}

function speed(factor) {
  if (!Number.isFinite(factor) || factor < 0.5 || factor > 5) throw Error('Informe um multiplicador de 0,5 a 5.');
  if (factor === 1) releaseSpeed();
  else {
    const movement = playerMovement();
    if (!movement) throw Error('Entre na partida e aguarde o personagem.');
    bindSpeed(movement);
    speedHook.peak = 0;
  }
  speedFactor = factor;
  speedInput.value = String(factor);
  showSpeed();
  return factor;
}

function inspectSpeed() {
  const r = rt(), p = player();
  const hook = speedHook && {
    uid: speedHook.behavior.j.uid, field: 'Za', base: speedHook.behavior.Za,
    effective: speedHook.behavior.Za * speedFactor, peakUnitsPerSecond: speedHook.peak
  };
  const candidates = (r.types.t193?.q || []).map(base => ({
    uid: base.uid, x: base.x, y: base.y,
    behaviors: (base.da || []).map(b => ({
      sid: b.type?.Ba, state: b.Fa?.() ?? null,
      save: b.Fa?.toString() ?? null, load: b.La?.toString() ?? null
    }))
  }));
  const result = { factor: speedFactor, hook, player: { x: p.x, y: p.y }, candidates };
  console.log(JSON.stringify(result, null, 2));
  return result;
}
const progression = (function makeProgression(getRuntime, requirePlayer) {
  const fields = Object.freeze({
    score:[786077295764920,"SCORE"],
    xp:[4983825943803149,"expierence_points"],
    cost:[398037222942475,"perk_cost"],
    learnt:[934144861837941,"perks_learnt_count"],
    karma:[198696618284282,"karma_points"]
  });
  const limit=1000000000;
  function variable(key) {
    requirePlayer();
    const [sid,name]=fields[key];
    const v=getRuntime()?.rk?.[String(sid)];
    if(!v||v.name!==name||String(v.Ba)!==String(sid)||v.parent||v.Uo||typeof v.bi!=="function"||typeof v.rg!=="function")
      throw Error("Variável de progressão incompatível: "+name);
    return v;
  }
  function read(key) {
    const value=variable(key).bi();
    if(typeof value!=="number"||!Number.isFinite(value))throw Error("Valor de progressão inválido: "+key);
    return value;
  }
  function integer(value,min=0) {
    if(!Number.isSafeInteger(value)||value<min||value>limit)throw Error("Informe um inteiro entre "+min+" e "+limit+".");
    return value;
  }
  function write(key,value) {
    integer(value);
    const v=variable(key);
    v.rg(value);
    if(v.bi()!==value)throw Error("O runtime não aceitou o valor.");
    return value;
  }
  return Object.freeze({
    snapshot(){return Object.fromEntries(Object.keys(fields).map(key=>[key,read(key)]));},
    addXP(amount){integer(amount,1);return write("xp",read("xp")+amount);},
    setXP(value){return write("xp",value);},
    setScore(value){return write("score",value);}
  });
})(rt, player);
function inspectPerks(){const r=rt(),vars=JSON.parse(r.cH()).events.vars;const out=Object.entries(vars).map(([sid,value])=>({sid,value,name:r.rk?.[sid]?.name??r.xv?.[sid]?.name??null}));console.table(out.filter(v=>/point|score|perk|exp|skill/i.test(v.name||'')));return out;}
function hammer(){const r=rt(),p=player(),t=r.types.t920,layer=r.wa.Bo(1192918617920309);if(!layer||!t?.be||!t.oc||t.sd?.length!==3||t.sd.some(x=>!x.be))throw Error('Container Hammer incompatível.');const base=r.Yn(t,layer,p.x+110,p.y);if(!base)throw Error('Falha ao criar Hammer.');r.Hc();try{const members=[base,...(base.siblings||[])];if(members.length!==3||!members.some(o=>o.type.name==='t930')||!members.some(o=>o.type.name==='t921'))throw Error('Container incompleto.');for(const o of members.slice(1)){const st=structuredClone(r.zt(o));const pins=Object.values(st.behs||{}).filter(b=>'uid'in b&&'pa'in b&&'m'in b);if(!pins.length)throw Error('Pin do Hammer não identificado.');for(const pin of pins){pin.uid=base.uid;pin.pa=0;pin.pd=0;pin.msa=base.u;pin.tsa=0;pin.lka=base.u;pin.m=1;}r.$o(o,st);for(const b of o.da||[])b.ue?.();}base.visible=false;restoreVehicle(base);trackedVehicles.set(base.uid,base);return members.map(o=>({uid:o.uid,type:o.type.name}));}catch(e){r.$e(base);r.Hc();throw e;}}



const host=document.createElement('div');host.style.cssText='position:fixed;top:15px;right:15px;z-index:2147483647;';host.hidden=true;document.body.append(host);
const root=host.attachShadow({mode:'open'});
root.innerHTML=`<style>:host{font:14px system-ui;color:#e4e9df}section{box-sizing:border-box;width:min(360px,90vw);background:#18201c;border:1px solid #68775c;border-radius:12px;padding:16px;max-height:90vh;overflow:auto;box-shadow:0 8px 30px #0008}h2{font-size:18px;margin:0 0 4px;color:#c8daa8}small{color:#a5b09e}label{display:block;margin-top:12px}input,select,button{box-sizing:border-box;width:100%;margin-top:5px;padding:9px;background:#28342b;color:#eee;border:1px solid #64715e;border-radius:6px;font:inherit}button{cursor:pointer}button.primary{background:#9cb77d;color:#172117;font-weight:bold}#status{min-height:34px;overflow-wrap:anywhere}#close{width:auto;float:right;margin:0}button:disabled{opacity:.45}</style><section><button id="close">×</button><header><h2>MINI DAYZ / TRAINER</h2><small>v${version} • F8 para abrir/ocultar</small></header><label>Categoria<select id="cat"></select></label><label>Buscar<input id="search" placeholder="Nome ou tipo interno"></label><label>Item<select id="item" size="8"></select></label><label>Quantidade<input id="qty" type="number" min="1" max="10" value="1"></label><label id="roundLabel">Munição por caixa<input id="rounds" type="number" min="1" max="100" value="30"></label><label id="condLabel">Durabilidade (%)<input id="condition" type="number" min="1" max="100" value="100"></label><p id="details"></p><button class="primary" id="spawn">Gerar no chão</button><button id="backup">Exportar estado atual</button><p id="status" role="status">Capacidades conhecidas preservadas.</p></section>`;
const $=id=>root.getElementById(id);
function option(v,n){const o=document.createElement('option');o.value=v;o.textContent=n;return o;}
$('cat').append(option('','Todas'));for(const c of [...new Set(catalog.map(i=>i.category))].sort())$('cat').append(option(c,c));
function refresh(){const old=$('item').value,q=$('search').value.toLowerCase(),c=$('cat').value;$('item').replaceChildren();for(const i of catalog.filter(i=>(!c||i.category===c)&&`${i.name} ${i.type} ${i.sprite}`.toLowerCase().includes(q)).sort((a,b)=>a.name.localeCompare(b.name)))$('item').append(option(i.type,`${i.name} (${i.type})`));if([...$('item').options].some(o=>o.value===old))$('item').value=old;else $('item').selectedIndex=0;$('spawn').disabled=!$('item').value;}
function details(){const i=catalog.find(i=>i.type===$('item').value), t=i&&rt()?.types?.[i.type];const cfg=t&&configs.find(c=>c.refs.every(s=>t.ms.includes(s)));const blocked=!i||i.category==='Coletes'||!!t?.ms?.includes(8125828935604742)||!!(cfg&&capacities[i.type]===undefined);$('roundLabel').style.display=i?.category==='Munições'?'block':'none';$('condLabel').style.display=t?.ms?.includes(3761387820644486)?'block':'none';$('details').textContent=blocked?'Item indisponível ou armazenamento não mapeado.':cfg?'Compartimentos: '+capacities[i.type]:' ';$('spawn').disabled=blocked;}
$('cat').onchange=$('search').oninput=()=>{refresh();details();};$('item').onchange=details;refresh();details();
$('spawn').onclick=()=>{try{const a=spawn($('item').value,Number($('qty').value),{rounds:Number($('rounds').value),condition:Number($('condition').value)});$('status').textContent=a.length+' instância(s) criada(s). Confira no chão.';}catch(e){$('status').textContent=e.message;}};
$('backup').onclick=()=>{try{const r=rt();if(!r?.types?.t181?.q?.[0])throw Error('Entre na partida.');const b=new Blob([r.cH()],{type:'application/json'}),u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download='MiniDayZ-runtime-save.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);$('status').textContent='Estado exportado (JSON do runtime).';}catch(e){$('status').textContent=e.message;}};
const toggle=()=>{host.hidden=!host.hidden;};$('close').onclick=()=>{host.hidden=true;};
const key=e=>{if(e.key==='F8'&&!e.repeat){e.preventDefault();e.stopPropagation();toggle();}};window.addEventListener('keydown',key,true);
for(const ev of ['keydown','keyup','keypress','pointerdown','pointerup','mousedown','mouseup','click','wheel','touchstart','touchend'])root.addEventListener(ev,e=>e.stopPropagation());

const section=root.querySelector('section');const tabs=document.createElement('div');tabs.style.cssText='display:flex;gap:6px;margin:10px 0';const oldNodes=Array.from(section.children).filter(n=>!['H2','H3','HEADER','STYLE'].includes(n.tagName)&&!n.contains($('close')));const itemPane=document.createElement('div');for(const n of oldNodes)itemPane.append(n);section.append(tabs,itemPane);const pp=document.createElement('div'),vp=document.createElement('div');section.append(pp,vp);pp.hidden=vp.hidden=true;
function btn(parent,label,fn){const b=document.createElement('button');b.textContent=label;b.type='button';b.onclick=fn;parent.append(b);return b;}
for(const [label,pane] of [['Itens',itemPane],['Personagem',pp],['Veículos',vp]])btn(tabs,label,()=>{for(const a of [itemPane,pp,vp])a.hidden=a!==pane;});
const msg=document.createElement('p');pp.append(msg);const rows={};for(const [k,label] of Object.entries({vida:'Vida',fome:'Saciedade',sede:'Hidratação',temperatura:'Temperatura'})){const row=document.createElement('div');row.style.cssText='margin:12px 0';const title=document.createElement('div');row.append(title);rows[k]=title;btn(row,'Restaurar '+label,()=>{try{stat(k,100);msg.textContent=label+' restaurada.';}catch(e){msg.textContent=e.message;}});const l=document.createElement('label'),cb=document.createElement('input');cb.type='checkbox';cb.style.width='auto';cb.onchange=()=>cb.checked?locks.add(k):locks.delete(k);l.append(cb,' Manter em 100%');row.append(l);pp.append(row);}
btn(pp,'Restaurar todos',()=>{try{for(const k of Object.keys(statIds))stat(k,100);msg.textContent='Atributos restaurados.';}catch(e){msg.textContent=e.message;}});btn(pp,'Reparar equipamentos vestidos',()=>{try{msg.textContent=repair()+' equipamentos reparados.';}catch(e){msg.textContent=e.message;}});const rl=document.createElement('label'),rc=document.createElement('input');rc.type='checkbox';rc.style.width='auto';rc.onchange=()=>rc.checked?locks.add('repair'):locks.delete('repair');rl.append(rc,' Manter durabilidade');pp.append(rl);const note=document.createElement('p');note.textContent='Manter vida não garante invulnerabilidade a dano instantâneo. Controles experimentais.';pp.append(note);
const vn=document.createElement('p');vn.textContent='Experimental: salve antes. Escolha uma área aberta, fora de construções. O veículo aparece 110 unidades à direita.';vp.append(vn);const vs=document.createElement('p');for(const n of Object.keys(vehicleModels))btn(vp,'Gerar '+n,()=>{try{const a=vehicle(n);console.table(a);vs.textContent='Veículo criado. Teste entrada e direção.';}catch(e){vs.textContent=e.message;}});vp.append(vs);
function check(parent,label,k){const l=document.createElement('label'),c=document.createElement('input');c.type='checkbox';c.style.width='auto';c.onchange=()=>c.checked?locks.add(k):locks.delete(k);l.append(c,' '+label);parent.append(l);}
check(pp,'Munição infinita (armas calibradas)', 'ammo');
btn(pp,'Calibrar munição das armas equipadas',()=>{try{msg.textContent=learnAmmo()+' arma(s) calibrada(s). Recarregue totalmente antes.';}catch(e){msg.textContent=e.message;}});
const speedLabel=document.createElement('label');speedLabel.textContent='Velocidade de movimento (multiplicador)';
const speedInput=document.createElement('input');speedInput.type='number';speedInput.min='0.5';speedInput.max='5';speedInput.step='any';speedInput.value='1';speedLabel.append(speedInput);pp.append(speedLabel);
const speedFeedback = document.createElement('p');
speedFeedback.setAttribute('role', 'status');
const speedReadout = document.createElement('small');
function showSpeed() {
  let text = 'Velocidade normal (1×).';
  if (speedFactor !== 1) {
    let measurement = 'Aguardando o personagem.';
    if (speedHook) measurement = speedHook.peak > 0
      ? 'Pico medido: ' + Math.round(speedHook.peak) + ' unidades/s.' : 'Aguardando movimento.';
    text = 'Velocidade: ' + speedFactor + '× · ' + measurement;
  }
  if (speedReadout.textContent !== text) speedReadout.textContent = text;
}
function setPanelSpeed(factor) {
  try {
    speed(factor);
    speedFeedback.textContent = '';
  } catch (e) { speedFeedback.textContent = e.message; }
}
btn(pp, 'Aplicar velocidade', () => setPanelSpeed(speedInput.valueAsNumber));
btn(pp, 'Restaurar velocidade normal', () => setPanelSpeed(1));
pp.append(speedReadout, speedFeedback);
showSpeed();
btn(pp,'Diagnóstico de velocidade',()=>{try{inspectSpeed();speedFeedback.textContent='Diagnóstico disponível no console.';}catch(e){speedFeedback.textContent=e.message;}});
btn(pp,'Diagnóstico de pontos e perks',()=>{try{console.log(inspectPerks());msg.textContent='Diagnóstico no console; nenhuma variável modificada.';}catch(e){msg.textContent=e.message;}});

const progressBox=document.createElement('div');
progressBox.style.cssText='border-top:1px solid #68775c;margin-top:16px;padding-top:12px';
const progressTitle=document.createElement('h3');progressTitle.textContent='Progressão / Perks';progressBox.append(progressTitle);
const progressStatus=document.createElement('p');progressStatus.setAttribute('role','status');progressStatus.textContent='Entre na partida e consulte os valores.';progressBox.append(progressStatus);
const progressInfo=document.createElement('p');progressInfo.style.whiteSpace='pre-line';progressBox.append(progressInfo);
function refreshProgress(){const s=progression.snapshot();progressInfo.textContent='Experiência: '+s.xp+'\nCusto atual: '+s.cost+'\nPerks aprendidos: '+s.learnt+'\nPontuação: '+s.score+'\nKarma: '+s.karma;return s;}
function progressAction(action){try{const value=action();refreshProgress();progressStatus.textContent=typeof value==='number'?'Valor aplicado: '+value:'Valores atualizados.';}catch(e){progressStatus.textContent=e.message;}}
function progressInput(label,initial){const l=document.createElement('label');l.textContent=label;const input=document.createElement('input');input.type='number';input.min='0';input.max='1000000000';input.step='1';input.value=String(initial);l.append(input);progressBox.append(l);return input;}
function inputValue(input){if(!input.value.trim())throw Error('Informe um valor.');return Number(input.value);}
btn(progressBox,'Consultar progressão',()=>progressAction(refreshProgress));
const xpInput=progressInput('Pontos de experiência',1000);
btn(progressBox,'Adicionar experiência',()=>progressAction(()=>progression.addXP(inputValue(xpInput))));
btn(progressBox,'Definir saldo de experiência',()=>progressAction(()=>progression.setXP(inputValue(xpInput))));
const scoreInput=progressInput('Pontuação (SCORE)',0);
btn(progressBox,'Definir pontuação',()=>progressAction(()=>progression.setScore(inputValue(scoreInput))));
const progressNote=document.createElement('small');progressNote.textContent='Com experiência suficiente, adquira perks pelo menu original. O custo, os níveis e os contadores de perks continuam sob controle do jogo.';progressBox.append(progressNote);
pp.prepend(progressBox);

btn(vp,'Gerar Hammer (experimental)',()=>{try{console.table(hammer());vs.textContent='Hammer criado; teste direção e aparência.';}catch(e){vs.textContent=e.message;}});
check(vp,'Combustível infinito (veículos registrados)', 'fuel');check(vp,'Condição infinita (veículos registrados)', 'vehicleCondition');
btn(vp,'Registrar veículo próximo',()=>{try{const v=selectVehicle();vs.textContent='Veículo registrado: '+v.uid;}catch(e){vs.textContent=e.message;}});
btn(vp,'Reparar e abastecer registrados',()=>{try{for(const [uid,v] of trackedVehicles)if(rt().tj(uid)===v)restoreVehicle(v);vs.textContent='Veículos restaurados.';}catch(e){vs.textContent=e.message;}});
btn(vp,'Consultar veículos',()=>{console.table(vehicleList());vs.textContent=vehicleList().length+' veículo(s) registrado(s). Veja o console.';});
window.MDZ_INFINITE_AMMO?.stop?.();window.MDZ_VEHICLES?.stop?.();
const extraTimer=setInterval(()=>{try{if(locks.has('ammo'))infiniteAmmo();for(const [uid,v] of trackedVehicles){if(rt().tj(uid)!==v){trackedVehicles.delete(uid);continue;}if(locks.has('fuel'))v.cc[3]=v.cc[4];if(locks.has('vehicleCondition'))v.cc[1]=v.cc[2];}}catch(e){locks.delete('ammo');locks.delete('fuel');locks.delete('vehicleCondition');vs.textContent=e.message;}},100);
const speedTimer = setInterval(() => {
  if (speedFactor === 1) return;
  try { bindSpeed(playerMovement()); }
  catch (e) {
    speed(1);
    speedFeedback.textContent = e.message;
  }
  showSpeed();
}, 100);
const timer=setInterval(()=>{try{for(const k of Object.keys(statIds)){if(locks.has(k))stat(k,100);rows[k].textContent=k+' · '+Number(stat(k)).toFixed(1)+'%';}if(locks.has('repair'))repair();}catch(e){if(locks.size){locks.clear();for(const c of pp.querySelectorAll('input[type=checkbox]'))c.checked=false;msg.textContent='Controles desativados: '+e.message;}}},250);

window.MDZ_TRAINER={version,progression,catalog,spawn,toggle,stat,repair,vehicle,vehicleList,selectVehicle,locks,ammoCapacity,learnAmmo,speed,inspectSpeed,inspectPerks,hammer,close(){clearInterval(speedTimer);speed(1);clearInterval(extraTimer);clearInterval(timer);locks.clear();window.removeEventListener('keydown',key,true);host.remove();}};
console.log(`MDZ Trainer v${version} instalado. F8 para alternar.`);
})();
