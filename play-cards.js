/* Kimuro Tales: card games page (play-cards.html). Rules engines for Partner Duel and Wildlands + demo matches. No network, no libraries. */
(function(){
"use strict";
/* Kimuro card games: rules engines for Partner Duel and Wildlands. */
var DATA = {"A":{"rules":{"start_hand":5,"hand_limit":7,"actions_per_turn":2,"first_turn_actions_p1":1,"resolve":3,"rally_draw":2,"bond_slots":{"1":3,"2":4,"3":5},"evolve_need":{"2":3,"3":4},"strike_base":1,"final_round":14,"react_limit":1,"deadwood_cost":3},"cards":{"spk_leap":{"id":"spk_leap","fam":"sparkusk","name":"Lightning Leap","cost":2,"play":[["extra_strike",1],["extra_strike",1]],"bond":["strike",1],"sig":true,"ptxt":"Strike twice, each with +1 (these do not use your Strike for the turn).","btxt":"READY: your Strikes deal +1.","art":["scenes/sparkusk_1_s.webp",0.33,0.33]},"spk_pounce":{"id":"spk_pounce","fam":"sparkusk","name":"Static Pounce","cost":0,"play":[["strain",1]],"bond":["counter",1],"sig":false,"ptxt":"Deal 1 strain.","btxt":"REACT: when the rival Strikes you, deal 1 strain to the rival.","art":["scenes/sparkusk_2_s.webp",0.22,0.26]},"spk_circle":{"id":"spk_circle","fam":"sparkusk","name":"Circle Three Times","cost":1,"play":[["draw",2]],"bond":["counter",1],"sig":false,"ptxt":"Draw 2.","btxt":"REACT: when the rival Strikes you, deal 1 strain to the rival.","art":["scenes/sparkusk_1_s.webp",0.33,0.33]},"spk_shadow":{"id":"spk_shadow","fam":"sparkusk","name":"Shadow Spark","cost":1,"play":[["pierce",2]],"bond":["prevent",1],"sig":false,"ptxt":"Deal 2 strain. It cannot be Reacted to.","btxt":"REACT: prevent 1 strain from one Strike or technique.","art":["scenes/sparkusk_2_s.webp",0.22,0.26]},"spk_rush":{"id":"spk_rush","fam":"sparkusk","name":"Bolt Rush","cost":2,"play":[["strain_if_rival_none_ready",3,1]],"bond":["strike",1],"sig":false,"ptxt":"Deal 3 strain, +1 if the rival has no ready bonded cards.","btxt":"READY: your Strikes deal +1.","art":["scenes/sparkusk_1_s.webp",0.33,0.33]},"spk_silence":{"id":"spk_silence","fam":"sparkusk","name":"Storm Silence","cost":1,"play":[["exhaust_rival",2],["action",1]],"bond":["strike",1],"sig":false,"ptxt":"Exhaust 2 of the rival's ready bonded cards (you choose). Gain 1 action.","btxt":"READY: your Strikes deal +1.","art":["scenes/sparkusk_1_s.webp",0.33,0.33]},"neu_bold":{"id":"neu_bold","fam":"neutral","name":"Bold Rush","cost":1,"play":[["extra_strike",1]],"bond":["strike",1],"sig":false,"ptxt":"Strike with +1 (does not use your Strike for the turn).","btxt":"READY: your Strikes deal +1.","art":["lands/verdant_valley.webp",0.5,0.5]},"neu_breath":{"id":"neu_breath","fam":"neutral","name":"Steady Breath","cost":0,"play":[["heal",1]],"bond":["counter",1],"sig":false,"ptxt":"Remove 1 strain from your partner.","btxt":"REACT: when the rival Strikes you, deal 1 strain to the rival.","art":["lands/light_grove.webp",0.5,0.5]},"neu_lesson":{"id":"neu_lesson","fam":"neutral","name":"Keeper's Lesson","cost":0,"play":[["ready",1],["draw",1]],"bond":["techguard",2],"sig":false,"ptxt":"Ready 1 of your bonded cards. Draw 1.","btxt":"REACT: prevent 2 strain from one technique.","art":["lands/coral_bay.webp",0.5,0.5]},"mgx_stomp":{"id":"mgx_stomp","fam":"magmoxling","name":"Blue Flame Stomp","cost":2,"play":[["strain_ready_bonded",4]],"bond":["counter",2],"sig":true,"ptxt":"Deal strain equal to your ready bonded cards (after paying), max 4.","btxt":"REACT: when the rival Strikes you, deal 2 strain to the rival.","art":["scenes/magmoxling_2_s.webp",0.75,0.3]},"mgx_hearth":{"id":"mgx_hearth","fam":"magmoxling","name":"Ember Hearth","cost":0,"play":[["heal",2]],"bond":["prevent",1],"sig":false,"ptxt":"Remove 2 strain from your partner.","btxt":"REACT: prevent 1 strain from one Strike or technique.","art":["scenes/magmoxling_2_s.webp",0.75,0.3]},"mgx_shoulder":{"id":"mgx_shoulder","fam":"magmoxling","name":"Stone Shoulder","cost":1,"play":[["heal",1],["ready",1]],"bond":["prevent",1],"sig":false,"ptxt":"Remove 1 strain from your partner. Ready 1 of your bonded cards.","btxt":"REACT: prevent 1 strain from one Strike or technique.","art":["scenes/magmoxling_1_s.webp",0.6,0.4]},"mgx_crack":{"id":"mgx_crack","fam":"magmoxling","name":"Lava Crack","cost":1,"play":[["strain",2]],"bond":["counter",1],"sig":false,"ptxt":"Deal 2 strain.","btxt":"REACT: when the rival Strikes you, deal 1 strain to the rival.","art":["scenes/magmoxling_2_s.webp",0.75,0.3]},"mgx_quiet":{"id":"mgx_quiet","fam":"magmoxling","name":"Soundless Fire","cost":2,"play":[["pierce",3]],"bond":["prevent",1],"sig":false,"ptxt":"Deal 3 strain. It cannot be Reacted to.","btxt":"REACT: prevent 1 strain from one Strike or technique.","art":["scenes/magmoxling_2_s.webp",0.75,0.3]},"mgx_nest":{"id":"mgx_nest","fam":"magmoxling","name":"Nesting Birds","cost":0,"play":[["ready",2]],"bond":["techguard",2],"sig":false,"ptxt":"Ready 2 of your bonded cards.","btxt":"REACT: prevent 2 strain from one technique.","art":["scenes/magmoxling_1_s.webp",0.6,0.4]},"neu_rations":{"id":"neu_rations","fam":"neutral","name":"Trail Rations","cost":1,"play":[["draw",2]],"bond":["prevent",1],"sig":false,"ptxt":"Draw 2.","btxt":"REACT: prevent 1 strain from one Strike or technique.","art":["lands/gale_ridge.webp",0.5,0.5]},"neu_rest":{"id":"neu_rest","fam":"neutral","name":"Rest by the Fire","cost":0,"play":[["heal",1],["draw",1]],"bond":["prevent",1],"sig":false,"ptxt":"Remove 1 strain from your partner. Draw 1.","btxt":"REACT: prevent 1 strain from one Strike or technique.","art":["lands/amber_desert.webp",0.5,0.5]},"flt_glide":{"id":"flt_glide","fam":"fluttox","name":"Gust Glide","cost":1,"play":[["strain",2],["ready",1]],"bond":["dodge",0],"sig":true,"ptxt":"Deal 2 strain. Ready 1 of your bonded cards.","btxt":"REACT: prevent all strain from one Strike.","art":["scenes/fluttox_1_s.webp",0.48,0.3]},"flt_shiny":{"id":"flt_shiny","fam":"fluttox","name":"Shiny Collection","cost":0,"play":[["loot",2,1]],"bond":["prevent",1],"sig":false,"ptxt":"Draw 2, then put 1 card from your hand on the bottom of your deck.","btxt":"REACT: prevent 1 strain from one Strike or technique.","art":["scenes/fluttox_1_s.webp",0.48,0.3]},"flt_cross":{"id":"flt_cross","fam":"fluttox","name":"Crosswind","cost":1,"play":[["pierce",2]],"bond":["counter",1],"sig":false,"ptxt":"Deal 2 strain. It cannot be Reacted to.","btxt":"REACT: when the rival Strikes you, deal 1 strain to the rival.","art":["scenes/fluttox_1_s.webp",0.48,0.3]},"flt_veil":{"id":"flt_veil","fam":"fluttox","name":"Feather Veil","cost":0,"play":[["ready",1],["draw",1]],"bond":["dodge",0],"sig":false,"ptxt":"Ready 1 of your bonded cards. Draw 1.","btxt":"REACT: prevent all strain from one Strike.","art":["scenes/fluttox_1_s.webp",0.48,0.3]},"flt_three":{"id":"flt_three","fam":"fluttox","name":"Three Somersaults","cost":2,"play":[["strain",3],["draw_if_no_strain",1]],"bond":["strike",1],"sig":false,"ptxt":"Deal 3 strain. If your partner has no strain, draw 1.","btxt":"READY: your Strikes deal +1.","art":["scenes/fluttox_1_s.webp",0.48,0.3]},"flt_updraft":{"id":"flt_updraft","fam":"fluttox","name":"Updraft","cost":1,"play":[["ready",2],["draw",1]],"bond":["techguard",2],"sig":false,"ptxt":"Ready 2 of your bonded cards. Draw 1.","btxt":"REACT: prevent 2 strain from one technique.","art":["scenes/fluttox_2_s.webp",0.35,0.3]},"vld_dance":{"id":"vld_dance","fam":"veldfawn","name":"Leaf Dance","cost":2,"play":[["heal",2],["strain",2]],"bond":["prevent",1],"sig":true,"ptxt":"Remove 2 strain from your partner. Deal 2 strain.","btxt":"REACT: prevent 1 strain from one Strike or technique.","art":["scenes/veldfawn_1_s.webp",0.4,0.3]},"vld_step":{"id":"vld_step","fam":"veldfawn","name":"Flower Step","cost":0,"play":[["heal",1],["draw",1]],"bond":["prevent",1],"sig":false,"ptxt":"Remove 1 strain from your partner. Draw 1.","btxt":"REACT: prevent 1 strain from one Strike or technique.","art":["scenes/veldfawn_2_s.webp",0.4,0.28]},"vld_thorn":{"id":"vld_thorn","fam":"veldfawn","name":"Thorn Lash","cost":1,"play":[["strain",2]],"bond":["strike",1],"sig":false,"ptxt":"Deal 2 strain.","btxt":"READY: your Strikes deal +1.","art":["scenes/veldfawn_2_s.webp",0.4,0.28]},"vld_sprout":{"id":"vld_sprout","fam":"veldfawn","name":"Seedling","cost":1,"play":[["recover",1],["draw",1]],"bond":["counter",1],"sig":false,"ptxt":"Return 1 card from your spent pile to your hand. Draw 1.","btxt":"REACT: when the rival Strikes you, deal 1 strain to the rival.","art":["scenes/veldfawn_1_s.webp",0.4,0.3]},"vld_wall":{"id":"vld_wall","fam":"veldfawn","name":"Grove Wall","cost":1,"play":[["heal",2]],"bond":["techguard",2],"sig":false,"ptxt":"Remove 2 strain from your partner.","btxt":"REACT: prevent 2 strain from one technique.","art":["scenes/veldfawn_1_s.webp",0.4,0.3]},"vld_still":{"id":"vld_still","fam":"veldfawn","name":"Deadwood Stillness","cost":2,"play":[["heal",3],["draw",1]],"bond":["dodge",0],"sig":false,"ptxt":"Remove 3 strain from your partner. Draw 1.","btxt":"REACT: prevent all strain from one Strike.","art":["scenes/veldfawn_1_s.webp",0.4,0.3]},"azu_pounce":{"id":"azu_pounce","fam":"azukit","name":"Splash Pounce","cost":2,"play":[["pierce",3],["exhaust_rival",1]],"bond":["strike",1],"sig":true,"ptxt":"Deal 3 strain. It cannot be Reacted to. Exhaust 1 of the rival's ready bonded cards (you choose).","btxt":"READY: your Strikes deal +1.","art":["scenes/azukit_2_s.webp",0.3,0.27]},"azu_whisper":{"id":"azu_whisper","fam":"azukit","name":"Tide-Pool Whisper","cost":0,"play":[["pierce",1],["draw",1]],"bond":["prevent",1],"sig":false,"ptxt":"Deal 1 strain. It cannot be Reacted to. Draw 1.","btxt":"REACT: prevent 1 strain from one Strike or technique.","art":["scenes/azukit_1_s.webp",0.42,0.3]},"azu_undertow":{"id":"azu_undertow","fam":"azukit","name":"Undertow","cost":1,"play":[["exhaust_rival",2],["strain",1]],"bond":["techguard",2],"sig":false,"ptxt":"Exhaust 2 of the rival's ready bonded cards (you choose). Deal 1 strain.","btxt":"REACT: prevent 2 strain from one technique.","art":["scenes/azukit_2_s.webp",0.3,0.27]},"azu_print":{"id":"azu_print","fam":"azukit","name":"Lucky Paw-Print","cost":1,"play":[["draw",1],["exhaust_rival",1]],"bond":["prevent",1],"sig":false,"ptxt":"Draw 1. Exhaust 1 of the rival's ready bonded cards (you choose).","btxt":"REACT: prevent 1 strain from one Strike or technique.","art":["scenes/azukit_1_s.webp",0.42,0.3]},"azu_riptide":{"id":"azu_riptide","fam":"azukit","name":"Riptide","cost":2,"play":[["exhaust_rival",1],["pierce",3]],"bond":["counter",1],"sig":false,"ptxt":"Exhaust 1 of the rival's ready bonded cards (you choose). Deal 3 strain. It cannot be Reacted to.","btxt":"REACT: when the rival Strikes you, deal 1 strain to the rival.","art":["scenes/azukit_2_s.webp",0.3,0.27]},"azu_mirror":{"id":"azu_mirror","fam":"azukit","name":"Mirror Current","cost":1,"play":[["strain_rival_exhausted",4]],"bond":["prevent",1],"sig":false,"ptxt":"Deal 1 strain per exhausted rival bonded card (max 4).","btxt":"REACT: prevent 1 strain from one Strike or technique.","art":["scenes/azukit_2_s.webp",0.3,0.27]},"oss_clamp":{"id":"oss_clamp","fam":"bonepup","name":"Amberbone Clamp","cost":2,"play":[["strain",3],["exhaust_rival",1]],"bond":["strike",1],"sig":true,"ptxt":"Deal 3 strain. Exhaust 1 of the rival's ready bonded cards (you choose).","btxt":"READY: your Strikes deal +1.","art":["scenes/bonepup_1_s.webp",0.4,0.35]},"oss_stone":{"id":"oss_stone","fam":"bonepup","name":"Buried Stone","cost":0,"play":[["recover",1]],"bond":["prevent",1],"sig":false,"ptxt":"Return 1 card from your spent pile to your hand.","btxt":"REACT: prevent 1 strain from one Strike or technique.","art":["scenes/bonepup_1_s.webp",0.4,0.35]},"oss_rattle":{"id":"oss_rattle","fam":"bonepup","name":"Bone Rattle","cost":1,"play":[["exhaust_rival",2],["draw",1]],"bond":["counter",1],"sig":false,"ptxt":"Exhaust 2 of the rival's ready bonded cards (you choose). Draw 1.","btxt":"REACT: when the rival Strikes you, deal 1 strain to the rival.","art":["scenes/bonepup_2_s.webp",0.22,0.32]},"oss_sunset":{"id":"oss_sunset","fam":"bonepup","name":"Sunset Bite","cost":1,"play":[["strain_if_rival_none_ready",2,2]],"bond":["strike",1],"sig":false,"ptxt":"Deal 2 strain, +2 if the rival has no ready bonded cards.","btxt":"READY: your Strikes deal +1.","art":["scenes/bonepup_2_s.webp",0.22,0.32]},"oss_howl":{"id":"oss_howl","fam":"bonepup","name":"Desert Howl","cost":0,"play":[["rival_discard",1],["strain",1]],"bond":["dodge",0],"sig":false,"ptxt":"The rival discards 1 random card. Deal 1 strain.","btxt":"REACT: prevent all strain from one Strike.","art":["scenes/bonepup_1_s.webp",0.4,0.35]},"oss_hollow":{"id":"oss_hollow","fam":"bonepup","name":"Hollow Jaw","cost":2,"play":[["pierce",3],["recover",1]],"bond":["counter",1],"sig":false,"ptxt":"Deal 3 strain. It cannot be Reacted to. Return 1 card from your spent pile to your hand.","btxt":"REACT: when the rival Strikes you, deal 1 strain to the rival.","art":["scenes/bonepup_2_s.webp",0.22,0.32]}},"stages":{"sparkusk:1":{"name":"Sparkusk","cat":"Shadow-Spark Pup","end":4,"slots":3,"tk":"daring","tn":"Daring","tt":"Your turns have 3 actions, but Bond costs 2 actions.","el":["electric","dark"],"land":"Storm Spire","art":["scenes/sparkusk_1_s.webp",0.33,0.33]},"sparkusk:2":{"name":"Thunderusk","cat":"Bolt-Stripe Runner","end":4,"slots":4,"tk":"silence","tn":"Three Seconds of Silence","tt":"The first technique you play each turn cannot be Reacted to.","el":["electric","dark"],"land":"Storm Spire","art":["scenes/sparkusk_2_s.webp",0.22,0.26]},"sparkusk:3":{"name":"Voltexar","cat":"Tempest-Marked Apex","end":5,"slots":5,"tk":"tempest","tn":"Tempest-Marked","tt":"Your turns have 3 actions. At the end of your turn, exhaust all your bonded cards.","el":["electric","dark"],"land":"Storm Spire","art":["scenes/sparkusk_3_s.webp",0.47,0.24]},"magmoxling:1":{"name":"Magmoxling","cat":"Blue Flame Cub","end":7,"slots":3,"tk":"warm_flame","tn":"Warm Flame","tt":"When you Bond, remove 1 strain from your partner.","el":["rock","fire"],"land":"Dragon Spire","art":["scenes/magmoxling_1_s.webp",0.6,0.4]},"magmoxling:2":{"name":"Magmoxhorn","cat":"Blue Flame Scout","end":7,"slots":4,"tk":"silent_fire","tn":"Silent Fire","tt":"Whenever the rival Strikes you (even if the Strike is prevented), the rival takes 1 strain. This strain cannot be Reacted to.","el":["rock","fire"],"land":"Dragon Spire","art":["scenes/magmoxling_2_s.webp",0.75,0.3]},"magmoxling:3":{"name":"Magmoxvern","cat":"Blue Flame Rampart","end":7,"slots":5,"tk":"mountain4","tn":"Living Mountain","tt":"Each hit deals you at most 2 strain (a hit = one Strike, or one 'Deal strain' of a technique). You cannot React.","el":["rock","fire"],"land":"Dragon Spire","art":["scenes/magmoxling_3_s.webp",0.72,0.44]},"fluttox:1":{"name":"Fluttox","cat":"Crystal Fledgling","end":5,"slots":3,"tk":"somersault4","tn":"Somersault","tt":"The first Strike against you each rival turn (a Strike made by a technique counts) deals 1 less.","el":["wind","psychic"],"land":"Gale Ridge","art":["scenes/fluttox_1_s.webp",0.48,0.3]},"fluttox:2":{"name":"Windox","cat":"Gale Wing Scout","end":5,"slots":4,"tk":"whistle","tn":"Whistle Code","tt":"The rival plays with their hand revealed to you. Whenever you React, draw 1 card.","el":["wind","psychic"],"land":"Gale Ridge","art":["scenes/fluttox_2_s.webp",0.35,0.3]},"fluttox:3":{"name":"Crystalwing","cat":"Tempest Crystal Eagle","end":5,"slots":5,"tk":"storm4","tn":"Storm Within the Hour","tt":"Whenever you React, after that hit the rival takes 1 strain. This strain cannot be Reacted to.","el":["wind","psychic"],"land":"Gale Ridge","art":["scenes/fluttox_3_s.webp",0.43,0.27]},"veldfawn:1":{"name":"Veldfawn","cat":"Leaf Fawn","end":3,"slots":3,"tk":"sunward4","tn":"Sunward","tt":"At the start of your turn, you may exhaust 1 bonded card to remove 1 strain.","el":["grass","light"],"land":"Dark Forest","art":["scenes/veldfawn_1_s.webp",0.4,0.3]},"veldfawn:2":{"name":"Veldeer","cat":"Grove Sentinel","end":6,"slots":4,"tk":"sprout","tn":"Every Leaf Sprouts","tt":"Once per turn, after you play a technique from your hand, you may put it in your bond row exhausted (if a slot is free) instead of your spent pile. This is not your Bond action.","el":["grass","light"],"land":"Dark Forest","art":["scenes/veldfawn_2_s.webp",0.4,0.28]},"veldfawn:3":{"name":"Sylvanarch","cat":"Ancient Deadwood Spirit","end":6,"slots":5,"tk":"deadwood","tn":"Deadwood Renewal","tt":"Once per game, when you would be Winded, you may instead put 3 of your bonded cards (ready or exhausted) into your spent pile and remove all strain. You lose no Resolve.","el":["grass","ghost"],"land":"Dark Forest","art":["scenes/veldfawn_3_s.webp",0.35,0.25]},"azukit:1":{"name":"Azukit","cat":"Tide Kitten","end":5,"slots":3,"tk":"check_friends","tn":"Check on Friends","tt":"Whenever your technique strains the rival, remove 1 strain from your partner.","el":["water","psychic"],"land":"Coral Bay","art":["scenes/azukit_1_s.webp",0.42,0.3]},"azukit:2":{"name":"Azumaul","cat":"Wave-Mark Cat","end":5,"slots":4,"tk":"wave_mark4","tn":"Wave-Mark","tt":"Whenever your technique strains the rival, exhaust 1 of the rival's bonded cards.","el":["water","psychic"],"land":"Coral Bay","art":["scenes/azukit_2_s.webp",0.3,0.27]},"azukit:3":{"name":"Azuravox","cat":"Deep Tide Lion","end":6,"slots":5,"tk":"tide_breath","tn":"Tide Breath","tt":"Once per turn, you may pay 1 of a technique's cost by exhausting one of the RIVAL's ready bonded cards.","el":["water","psychic"],"land":"Coral Bay","art":["scenes/azukit_3_s.webp",0.22,0.33]},"bonepup:1":{"name":"Bonepup","cat":"Skeletal Desert Pup","end":4,"slots":3,"tk":"sunset","tn":"Sunset Check","tt":"At the end of your turn, if you played no technique this turn, return 1 card from your spent pile to your hand.","el":["ghost","dark"],"land":"Amber Desert","art":["scenes/bonepup_1_s.webp",0.4,0.35]},"bonepup:2":{"name":"Skelewolf","cat":"Desert Bone Hound","end":6,"slots":4,"tk":"fifteen","tn":"Fifteen Paces","tt":"The rival cannot remove strain with cards or traits. Being Winded and Deadwood Renewal still clear it.","el":["ghost","dark"],"land":"Amber Desert","art":["scenes/bonepup_2_s.webp",0.22,0.32]},"bonepup:3":{"name":"Deathmaw","cat":"Apex Bone Drake","end":6,"slots":5,"tk":"digest","tn":"Still Digesting","tt":"As a Play action, you may play a technique from your spent pile for +1 cost. Then remove it from the game.","el":["ghost","dark"],"land":"Amber Desert","art":["scenes/bonepup_3_s.webp",0.8,0.44]}},"fams":{"sparkusk":{"name":"Sparkusk","move":"Lightning Leap","land":"Storm Spire"},"magmoxling":{"name":"Magmoxling","move":"Blue Flame Stomp","land":"Dragon Spire"},"fluttox":{"name":"Fluttox","move":"Gust Glide","land":"Gale Ridge"},"veldfawn":{"name":"Veldfawn","move":"Leaf Dance","land":"Dark Forest"},"azukit":{"name":"Azukit","move":"Splash Pounce","land":"Coral Bay"},"bonepup":{"name":"Bonepup","move":"Amberbone Clamp","land":"Amber Desert"}},"decks":{"sparkusk":{"spk_leap":2,"spk_pounce":2,"spk_circle":2,"spk_shadow":2,"spk_rush":2,"spk_silence":2,"neu_bold":2,"neu_breath":2,"neu_lesson":2},"magmoxling":{"mgx_stomp":2,"mgx_hearth":2,"mgx_shoulder":2,"mgx_crack":2,"mgx_quiet":2,"mgx_nest":2,"neu_rations":2,"neu_breath":2,"neu_rest":2},"fluttox":{"flt_glide":2,"flt_shiny":2,"flt_cross":2,"flt_veil":2,"flt_three":2,"flt_updraft":2,"neu_rest":2,"neu_lesson":2,"neu_bold":2},"veldfawn":{"vld_dance":2,"vld_step":2,"vld_thorn":2,"vld_sprout":2,"vld_wall":2,"vld_still":2,"neu_rations":2,"neu_bold":2,"neu_breath":2},"azukit":{"azu_pounce":2,"azu_whisper":2,"azu_undertow":2,"azu_print":2,"azu_riptide":2,"azu_mirror":2,"neu_lesson":2,"neu_rations":2,"neu_rest":2},"bonepup":{"oss_clamp":2,"oss_stone":2,"oss_rattle":2,"oss_sunset":2,"oss_howl":2,"oss_hollow":2,"neu_bold":2,"neu_rations":2,"neu_lesson":2}},"order":["sparkusk","magmoxling","fluttox","veldfawn","azukit","bonepup"]},"B":{"rules":{"energy_per_round":3,"energy_bank_max":2,"second_seat_round1_bonus_energy":0,"start_hand":5,"draw_per_round":1,"renown_to_win":12,"max_rounds":5,"rising_wilds_from_round":4,"rising_wilds_bonus":0,"bested_renown":1,"bested_by_stage":true,"raid_bonus":0,"evolve_uses_action":true,"rally_gap":0,"deploy_cost":1,"evolve_cost":{"2":2,"3":3},"called_land_discount":1,"creature_card_boost":1,"opening":"vanguard","attacker_loss":"repel","clash_renown":"attacker_flat","presence":"leader","habitat_bonus":1,"uncontested_value":1,"updraft_wind_bonus":0,"glory_heart_only":true,"evolve_from_round":2},"creatures":{"sparkusk_1":{"id":"sparkusk_1","fam":"sparkusk","stage":1,"name":"Sparkusk","cat":"Shadow-Spark Pup","el":["electric","dark"],"might":2,"home":"Storm Spire","ab":[{"id":"spark_step","name":"Spark Step","text":"When you deploy this, take another action right away.","sig":false}],"art":["scenes/sparkusk_1_s.webp",0.25,0.38]},"sparkusk_2":{"id":"sparkusk_2","fam":"sparkusk","stage":2,"name":"Thunderusk","cat":"Bolt-Stripe Runner","el":["electric","dark"],"might":3,"home":"Storm Spire","ab":[{"id":"lightning_leap","name":"Lightning Leap","text":"Action: move up to 2 lands (not through a Rampart), then clash an enemy there. If a trap sends it back, there is no clash.","sig":true}],"art":["scenes/sparkusk_2_s.webp",0.22,0.28]},"sparkusk_3":{"id":"sparkusk_3","fam":"sparkusk","stage":3,"name":"Voltexar","cat":"Tempest-Marked Apex","el":["electric","dark"],"might":4,"home":"Storm Spire","ab":[{"id":"lightning_leap","name":"Lightning Leap","text":"Action: move up to 2 lands (not through a Rampart), then clash an enemy there. If a trap sends it back, there is no clash.","sig":true},{"id":"storm_chain","name":"Storm Chain","text":"When this wins a clash that it started (Lightning Leap included), take another action right away.","sig":false}],"art":["scenes/sparkusk_3_s.webp",0.45,0.24]},"magmoxling_1":{"id":"magmoxling_1","fam":"magmoxling","stage":1,"name":"Magmoxling","cat":"Blue Flame Cub","el":["rock","fire"],"might":2,"home":"Dragon Spire","ab":[{"id":"warm_stones","name":"Warm Stones","text":"When this defends and loses by exactly 1, it is not Tired and the attacker gains no Renown: it stays, Spent.","sig":false}],"art":["scenes/magmoxling_1_s.webp",0.55,0.4]},"magmoxling_2":{"id":"magmoxling_2","fam":"magmoxling","stage":2,"name":"Magmoxhorn","cat":"Blue Flame Scout","el":["rock","fire"],"might":3,"home":"Dragon Spire","ab":[{"id":"warm_stones","name":"Warm Stones","text":"When this defends and loses by exactly 1, it is not Tired and the attacker gains no Renown: it stays, Spent.","sig":false},{"id":"stomp2","name":"Blue Flame Stomp","text":"When this defends and wins, the attacker is Repelled as usual and every other enemy at this land becomes Spent.","sig":true}],"art":["scenes/magmoxling_2_s.webp",0.68,0.25]},"magmoxling_3":{"id":"magmoxling_3","fam":"magmoxling","stage":3,"name":"Magmoxvern","cat":"Blue Flame Rampart","el":["rock","fire"],"might":4,"home":"Dragon Spire","ab":[{"id":"stomp3","name":"Blue Flame Stomp","text":"When this defends and wins, the attacker is Repelled as usual; every other stage-1 enemy at this land is Tired (no Renown) and every bigger one becomes Spent.","sig":true},{"id":"rampart","name":"Rampart","text":"This never moves by an action or by your cards, and enemy pushes can't move it. But if it loses an attack, it is Repelled one land toward home like any attacker. Enemies can't walk or Leap through its land (Glide, Updraft, Tailwind and Crosswind fly over). It counts +1 when you check who holds its land.","sig":false}],"art":["scenes/magmoxling_3_s.webp",0.7,0.4]},"fluttox_1":{"id":"fluttox_1","fam":"fluttox","stage":1,"name":"Fluttox","cat":"Crystal Fledgling","el":["wind","psychic"],"might":2,"home":"Gale Ridge","ab":[{"id":"glide","name":"Glide","text":"When this uses the Move action, it may go to any land (flying over Rampart).","sig":false}],"art":["scenes/fluttox_1_s.webp",0.45,0.3]},"fluttox_2":{"id":"fluttox_2","fam":"fluttox","stage":2,"name":"Windox","cat":"Gale Wing Scout","el":["wind","psychic"],"might":3,"home":"Gale Ridge","ab":[{"id":"glide","name":"Glide","text":"When this uses the Move action, it may go to any land (flying over Rampart).","sig":false},{"id":"gust2","name":"Gust Glide","text":"After this uses the Move action, you may push one stage-1 enemy at its new land to a next-door land (it keeps its Ready/Spent state).","sig":true}],"art":["scenes/fluttox_2_s.webp",0.37,0.3]},"fluttox_3":{"id":"fluttox_3","fam":"fluttox","stage":3,"name":"Crystalwing","cat":"Tempest Crystal Eagle","el":["wind","psychic"],"might":4,"home":"Gale Ridge","ab":[{"id":"glide","name":"Glide","text":"When this uses the Move action, it may go to any land (flying over Rampart).","sig":false},{"id":"gust3","name":"Gust Glide","text":"After this uses the Move action, you may push one enemy (not stage 3) at its new land to a next-door land (it keeps its Ready/Spent state).","sig":true},{"id":"foresight","name":"Foresight","text":"In a clash with this, after both cards are shown, you may take back your card (or no card) and commit another card from your hand. If both creatures have Foresight, the attacker decides first.","sig":false}],"art":["scenes/fluttox_3_s.webp",0.48,0.24]},"veldfawn_1":{"id":"veldfawn_1","fam":"veldfawn","stage":1,"name":"Veldfawn","cat":"Leaf Fawn","el":["grass","light"],"might":2,"home":"Dark Forest","ab":[{"id":"gentle","name":"Gentle Herd","text":"Your Tired creatures may come back at this creature's land instead of your Trailhead.","sig":false}],"art":["scenes/veldfawn_1_s.webp",0.28,0.3]},"veldfawn_2":{"id":"veldfawn_2","fam":"veldfawn","stage":2,"name":"Veldeer","cat":"Grove Sentinel","el":["grass","light"],"might":3,"home":"Dark Forest","ab":[{"id":"gentle","name":"Gentle Herd","text":"Your Tired creatures may come back at this creature's land instead of your Trailhead.","sig":false},{"id":"leaf_dance","name":"Leaf Dance","text":"Action: one of your Tired creatures comes back now at this land, Spent.","sig":true},{"id":"old_growth","name":"Old Growth","text":"When you score this creature's land at round end, it scores +1 Renown more. (Your own Trailhead never scores; a Heart held with no enemy there still scores only 1.)","sig":false}],"art":["scenes/veldfawn_2_s.webp",0.28,0.3]},"veldfawn_3":{"id":"veldfawn_3","fam":"veldfawn","stage":3,"name":"Sylvanarch","cat":"Ancient Deadwood Spirit","el":["grass","ghost"],"might":4,"home":"Dark Forest","ab":[{"id":"leaf_dance","name":"Leaf Dance","text":"Action: one of your Tired creatures comes back now at this land, Spent.","sig":true},{"id":"old_growth","name":"Old Growth","text":"When you score this creature's land at round end, it scores +1 Renown more. (Your own Trailhead never scores; a Heart held with no enemy there still scores only 1.)","sig":false},{"id":"shelter","name":"Deadwood Shelter","text":"Your other creatures at this land get +1 when they defend in a clash (not this creature itself).","sig":false}],"art":["scenes/veldfawn_3_s.webp",0.25,0.22]},"azukit_1":{"id":"azukit_1","fam":"azukit","stage":1,"name":"Azukit","cat":"Tide Kitten","el":["water","psychic"],"might":2,"home":"Coral Bay","ab":[{"id":"ripple","name":"Ripple","text":"Action: one enemy at this land becomes Spent.","sig":false}],"art":["scenes/azukit_1_s.webp",0.3,0.38]},"azukit_2":{"id":"azukit_2","fam":"azukit","stage":2,"name":"Azumaul","cat":"Wave-Mark Cat","el":["water","psychic"],"might":3,"home":"Coral Bay","ab":[{"id":"splash2","name":"Splash Pounce","text":"Action: one enemy at this land or a next-door land becomes Spent, and its owner loses 1 Energy (if they have any).","sig":true}],"art":["scenes/azukit_2_s.webp",0.28,0.3]},"azukit_3":{"id":"azukit_3","fam":"azukit","stage":3,"name":"Azuravox","cat":"Deep Tide Lion","el":["water","psychic"],"might":4,"home":"Coral Bay","ab":[{"id":"splash3","name":"Splash Pounce","text":"Action: one enemy at this land or a next-door land becomes Spent; its owner loses 1 Energy (if they have any) and you gain that 1.","sig":true},{"id":"deep_tide","name":"Deep Tide","text":"If this is in play when a round starts, your opponent's saved Energy is lost.","sig":false}],"art":["scenes/azukit_3_s.webp",0.25,0.34]},"bonepup_1":{"id":"bonepup_1","fam":"bonepup","stage":1,"name":"Bonepup","cat":"Skeletal Desert Pup","el":["ghost","dark"],"might":2,"home":"Amber Desert","ab":[{"id":"bury","name":"Bury","text":"Action: put a card from your hand face down under this land (one per land for you; it stays if this leaves). The first enemy that enters by its own move (Move, Leap, Glide, a tactic) goes back where it came from, Spent, and its clash is cancelled; then take the card back. Pushes, Repels, returns and placing don't trigger it.","sig":false}],"art":["scenes/bonepup_1_s.webp",0.3,0.35]},"bonepup_2":{"id":"bonepup_2","fam":"bonepup","stage":2,"name":"Skelewolf","cat":"Desert Bone Hound","el":["ghost","dark"],"might":3,"home":"Amber Desert","ab":[{"id":"tireless","name":"Tireless","text":"When this comes back from Tired, put it at any land, Ready.","sig":false},{"id":"clamp","name":"Amberbone Clamp","text":"When this attacks and wins, the Tired loser rests one extra round. (When this defends and wins, the attacker is only Repelled.)","sig":true}],"art":["scenes/bonepup_2_s.webp",0.2,0.33]},"bonepup_3":{"id":"bonepup_3","fam":"bonepup","stage":3,"name":"Deathmaw","cat":"Apex Bone Drake","el":["ghost","dark"],"might":4,"home":"Amber Desert","ab":[{"id":"tireless","name":"Tireless","text":"When this comes back from Tired, put it at any land, Ready.","sig":false},{"id":"clamp","name":"Amberbone Clamp","text":"When this attacks and wins, the Tired loser rests one extra round. (When this defends and wins, the attacker is only Repelled.)","sig":true},{"id":"unbroken","name":"Unbroken","text":"The first time each round this would be Tired, it stays where it is, Spent, and nobody gains Renown for it.","sig":false}],"art":["scenes/bonepup_3_s.webp",0.85,0.43]}},"tactics":{"blue_embers":{"id":"blue_embers","fam":"magmoxling","name":"Blue Embers","cost":1,"boost":3,"text":"One Ready enemy at a land with your Magmox creature becomes Spent.","art":["scenes/magmoxling_1_s.webp",0.55,0.4]},"daring_dash":{"id":"daring_dash","fam":"sparkusk","name":"Daring Dash","cost":0,"boost":3,"text":"Move one of your Ready creatures to a next-door land. It stays Ready.","art":["scenes/sparkusk_1_s.webp",0.25,0.38]},"morning_dew":{"id":"morning_dew","fam":"veldfawn","name":"Morning Dew","cost":0,"boost":2,"text":"Draw a card.","art":["scenes/veldfawn_1_s.webp",0.28,0.3]},"night_prowl":{"id":"night_prowl","fam":"bonepup","name":"Night Prowl","cost":1,"boost":1,"text":"Move one of your Spent creatures to a next-door land.","art":["scenes/bonepup_1_s.webp",0.3,0.35]},"regrowth":{"id":"regrowth","fam":"veldfawn","name":"Regrowth","cost":1,"boost":1,"text":"One of your Tired creatures comes back now at your Trailhead, Spent.","art":["scenes/veldfawn_1_s.webp",0.28,0.3]},"shiny_lure":{"id":"shiny_lure","fam":"fluttox","name":"Shiny Lure","cost":0,"boost":2,"text":"Push one stage-1 enemy to a next-door land (it keeps its Ready/Spent state).","art":["scenes/fluttox_1_s.webp",0.45,0.3]},"static_rush":{"id":"static_rush","fam":"sparkusk","name":"Static Rush","cost":0,"boost":1,"text":"Ready one of your Spent creatures in play (not one in your Den).","art":["scenes/sparkusk_1_s.webp",0.25,0.38]},"sunset_check":{"id":"sunset_check","fam":"bonepup","name":"Sunset Check","cost":1,"boost":2,"text":"Look at the top 2 cards of your deck. Put one in your hand and the other on the bottom.","art":["scenes/bonepup_1_s.webp",0.3,0.35]},"tailwind":{"id":"tailwind","fam":"fluttox","name":"Tailwind","cost":1,"boost":2,"text":"Move one of your creatures (Ready or Spent) to any land. It keeps its state.","art":["scenes/fluttox_1_s.webp",0.45,0.3]},"tide_pull":{"id":"tide_pull","fam":"azukit","name":"Tide Pull","cost":1,"boost":1,"text":"Pull one enemy from a land next to your Azukit creature into that land (it keeps its state; Magmoxvern can't be pulled).","art":["scenes/azukit_1_s.webp",0.3,0.38]},"undertow":{"id":"undertow","fam":"azukit","name":"Undertow","cost":1,"boost":3,"text":"Your opponent loses 1 Energy (play this only if they have some).","art":["scenes/azukit_1_s.webp",0.3,0.38]},"warm_gathering":{"id":"warm_gathering","fam":"magmoxling","name":"Warm Gathering","cost":1,"boost":1,"text":"Move up to two of your creatures one land each, toward a land with your Magmox creature.","art":["scenes/magmoxling_1_s.webp",0.55,0.4]}},"lands":{"storm_spire":{"id":"storm_spire","name":"Storm Spire","renown":2,"calls":["sparkusk"],"rule_id":"none","rule_name":"-","text":"No special rule."},"dragon_spire":{"id":"dragon_spire","name":"Dragon Spire","renown":2,"calls":["magmoxling"],"rule_id":"narrow_ledges","rule_name":"Narrow Ledges","text":"Each player may have at most 2 creatures here. Nothing can bring in a third: a Repelled creature stays where it is (Spent), and a returning Tired one waits one more round."},"gale_ridge":{"id":"gale_ridge","name":"Gale Ridge","renown":2,"calls":["fluttox"],"rule_id":"updraft","rule_name":"Updraft","text":"A creature leaving Gale Ridge with the Move action, Daring Dash or Night Prowl may go to any land. Pushes, Repels and other cards still go next door."},"dark_forest":{"id":"dark_forest","name":"Dark Forest","renown":2,"calls":["veldfawn"],"rule_id":"deep_cover","rule_name":"Deep Cover","text":"In a clash here, the defender wins ties."},"coral_bay":{"id":"coral_bay","name":"Coral Bay","renown":1,"calls":["azukit"],"rule_id":"tides","rule_name":"Tides","text":"Worth 1 Renown in odd rounds and 3 Renown in even rounds.","renown_even_rounds":3},"amber_desert":{"id":"amber_desert","name":"Amber Desert","renown":2,"calls":["bonepup"],"rule_id":"none","rule_name":"-","text":"No special rule."},"frozen_peaks":{"id":"frozen_peaks","name":"Frozen Peaks","renown":3,"calls":[],"rule_id":"none","rule_name":"-","text":"No special rule."},"lava_crater":{"id":"lava_crater","name":"Lava Crater","renown":3,"calls":[],"rule_id":"none","rule_name":"-","text":"No special rule."},"verdant_valley":{"id":"verdant_valley","name":"Verdant Valley","renown":1,"calls":[],"rule_id":"fertile","rule_name":"Fertile","text":"You may deploy creatures here as well as at your Trailhead."}},"decks":{"storm_raiders":{"name":"Storm Raiders","fams":["sparkusk","fluttox"],"trail":"gale_ridge","plan":"Hit the land the opponent left thin; Thunderusk leaps two lands; Fluttox pushes defenders out before a clash.","cards":["sparkusk_1","sparkusk_1","sparkusk_1","static_rush","static_rush","daring_dash","daring_dash","fluttox_1","fluttox_1","fluttox_1","tailwind","tailwind","shiny_lure","shiny_lure"]},"grove_tide":{"name":"Grove Tide","fams":["veldfawn","azukit"],"trail":"dark_forest","plan":"Stay put, deny actions, let Old Growth and the land values add up.","cards":["veldfawn_1","veldfawn_1","veldfawn_1","regrowth","regrowth","morning_dew","morning_dew","azukit_1","azukit_1","azukit_1","tide_pull","tide_pull","undertow","undertow"]},"ember_wind":{"name":"Ember Wind","fams":["magmoxling","fluttox"],"trail":"storm_spire","plan":"Rush the Magmox bond to stage 3 in the Heart while Fluttox moves attackers onto the wall.","cards":["magmoxling_1","magmoxling_1","magmoxling_1","warm_gathering","warm_gathering","blue_embers","blue_embers","fluttox_1","fluttox_1","fluttox_1","tailwind","tailwind","shiny_lure","shiny_lure"]},"tide_and_bone":{"name":"Tide and Bone","fams":["azukit","bonepup"],"trail":"amber_desert","plan":"Spend the opponent's creatures and Energy, hide traps on the lands they need, win small clashes that keep enemies out for two rounds.","cards":["azukit_1","azukit_1","azukit_1","tide_pull","tide_pull","undertow","undertow","bonepup_1","bonepup_1","bonepup_1","night_prowl","night_prowl","sunset_check","sunset_check"]}},"famnames":{"sparkusk":"Sparkusk","magmoxling":"Magmoxling","fluttox":"Fluttox","veldfawn":"Veldfawn","azukit":"Azukit","bonepup":"Bonepup","neutral":"Neutral"}}};
var AD = DATA.A, BD = DATA.B;

/* ---------------------------------------------------------------- shared helpers */
function rnd(r) { r.s = (r.s + 0x6D2B79F5) | 0; var t = r.s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
function rint(r, n) { return Math.floor(rnd(r) * n); }
function shuffle(r, a) { for (var i = a.length - 1; i > 0; i--) { var j = rint(r, i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function pick(r, a) { return a[rint(r, a.length)]; }
function clone(o) { return JSON.parse(JSON.stringify(o)); }
function cmpKey(a, b) { for (var i = 0; i < a.length; i++) { var x = +a[i], y = +b[i]; if (x < y) return -1; if (x > y) return 1; } return 0; }
function maxBy(list, key) { var best = list[0], bk = key(best); for (var i = 1; i < list.length; i++) { var k = key(list[i]); if (cmpKey(k, bk) > 0) { best = list[i]; bk = k; } } return best; }
function minBy(list, key) { var best = list[0], bk = key(best); for (var i = 1; i < list.length; i++) { var k = key(list[i]); if (cmpKey(k, bk) < 0) { best = list[i]; bk = k; } } return best; }
function sortBy(list, key) { return list.map(function (x, i) { return [key(x), i, x]; }).sort(function (a, b) { return cmpKey(a[0], b[0]) || a[1] - b[1]; }).map(function (e) { return e[2]; }); }
function range(n) { var a = []; for (var i = 0; i < n; i++) a.push(i); return a; }
function Need(q) { this.q = q; }
function count(a, x) { var n = 0; for (var i = 0; i < a.length; i++) if (a[i] === x) n++; return n; }
function uniq(a) { var o = []; a.forEach(function (x) { if (o.indexOf(x) < 0) o.push(x); }); return o; }
function sset(a) { return uniq(a).sort(); }
function ask(g, me, q) { if (g.answers && g.answers.length) return g.answers.shift(); q.me = me; throw new Need(q); }

/* ================================================================ PARTNER DUEL */
var AR = AD.rules;
var BOND_VALUE = { strike: .9, brace: .6, prevent: .6, dodge: .9, counter: .6, techguard: .5, spark: .7 };
var DAMAGE_OPS = { strain: 1, pierce: 1, extra_strike: 1, strain_ready_bonded: 1, strain_if_rival_none_ready: 1, strain_rival_exhausted: 1 };
var DEF_BOX = { prevent: 1, dodge: 1, techguard: 1, counter: 1 };
function AC(cid) { return AD.cards[cid]; }
function aStage(p) { return AD.stages[p.fam + ':' + p.stage]; }
function aTrait(p) { return aStage(p).tk; }
function aEnd(p) { return aStage(p).end; }
function aReady(p) { var o = []; p.bonded.forEach(function (b, i) { if (b[1]) o.push(i); }); return o; }

function initA(f0, f1, seed, first) {
  var s = { rng: { s: seed | 0 }, prng: [{ s: (seed * 7 + 1) | 0 }, { s: (seed * 7 + 2) | 0 }], p: [], active: first, first: first,
    turn: 0, winner: null, over: false, endedBy: null, log: [] };
  [f0, f1].forEach(function (fam) {
    var deck = [], spec = AD.decks[fam];
    for (var cid in spec) for (var n = 0; n < spec[cid]; n++) deck.push(cid);
    shuffle(s.rng, deck);
    var p = { fam: fam, stage: 1, strain: 0, resolve: AR.resolve, deck: deck, hand: [], spent: [], removed: [], bonded: [],
      actions: 0, struck: 0, bondedNow: 0, evolvedNow: 0, playedTech: 0, sproutUsed: false, tideUsed: false, silenceUsed: false,
      guard: false, reacts: 0 };
    s.p.push(p);
    for (var k = 0; k < AR.start_hand; k++) p.hand.push(deck.pop());
  });
  return s;
}

function GameA(s, ctl) { this.s = s; this.ctl = ctl; this.answers = []; }
GameA.prototype = {
  who: function (i) { return i === 0 ? 'You' : 'Rival'; },
  pn: function (i) { return (i === 0 ? 'your ' : "the rival's ") + aStage(this.s.p[i]).name; },
  Pn: function (i) { return (i === 0 ? 'Your ' : "Rival's ") + aStage(this.s.p[i]).name; },
  say: function (m) { if (this.s.log) this.s.log.push(m); },
  round: function () { return Math.floor((this.s.turn + 1) / 2); },
  clone: function () {
    var log = this.s.log; this.s.log = null;
    var h = new GameA(clone(this.s), [BASE_A, BASE_A]); this.s.log = log;
    h.s.rng = { s: Math.floor(rnd(this.s.rng) * 4294967296) | 0 };
    return h;
  },
  draw: function (i, n) {
    var p = this.s.p[i];
    for (var k = 0; k < n; k++) {
      if (!p.deck.length) {
        if (p.spent.length) { p.deck = p.spent; p.spent = []; shuffle(this.s.rng, p.deck); }
        this.say((i === 0 ? 'Your' : "Rival's") + ' deck is empty: the spent pile is shuffled into a new deck.');
        if (this.s.winner !== null || !p.deck.length) return;
      }
      p.hand.push(p.deck.pop());
    }
  },
  heal: function (i, n) {
    if (aTrait(this.s.p[1 - i]) === 'fifteen') { this.say('Fifteen Paces: ' + this.pn(i) + ' cannot remove strain.'); return 0; }
    var p = this.s.p[i], h = Math.min(n, p.strain);
    p.strain -= h;
    return h;
  },
  checkWinded: function (i) {
    var s = this.s, p = s.p[i], self = this;
    if (s.winner !== null || p.strain < aEnd(p)) return false;
    var dc = AR.deadwood_cost;
    if (aTrait(p) === 'deadwood' && p.bonded.length >= dc && p.removed.indexOf('deadwood') < 0) {
      var order = sortBy(range(p.bonded.length), function (k) { return [p.bonded[k][1], AC(p.bonded[k][0]).sig]; }).slice(0, dc);
      order.sort(function (a, b) { return b - a; }).forEach(function (k) { p.spent.push(p.bonded.splice(k, 1)[0][0]); });
      p.strain = 0; p.removed.push('deadwood');
      this.say('Deadwood Renewal: ' + this.pn(i) + ' lets go of ' + dc + ' memories and clears all strain. No Resolve lost!');
      return false;
    }
    p.resolve -= 1; p.strain = 0;
    this.say('** ' + this.Pn(i) + ' is WINDED! ' + (i === 0 ? 'You have' : 'The rival has') + ' ' + p.resolve + ' Resolve left. **');
    if (p.resolve <= 0) { s.winner = 1 - i; s.over = true; s.endedBy = 'resolve'; return true; }
    this.draw(i, AR.rally_draw);
    this.say('Rally: ' + this.pn(i) + ' clears all strain and ' + (i === 0 ? 'you draw ' : 'the rival draws ') + AR.rally_draw + '.');
    return true;
  },
  canReact: function (T) { if (aTrait(T) === 'mountain4') return false; return T.reacts < AR.react_limit; },
  deal: function (src, tgt, amount, kind, pierce, reactable) {
    var s = this.s; if (reactable === undefined) reactable = true;
    if (s.winner !== null) return 0;
    var S = s.p[src], T = s.p[tgt], hit = kind === 'strike' || kind === 'tech';
    if (kind === 'strike' && aTrait(T) === 'somersault4' && !T.guard) {
      T.guard = true;
      if (amount > 0) this.say('Somersault: the first Strike deals 1 less.');
      amount -= 1;
    }
    amount = Math.max(0, amount);
    if (hit && aTrait(T) === 'mountain4' && amount > 2) { this.say('Living Mountain: the hit deals at most 2 (was ' + amount + ').'); amount = 2; }
    if (pierce) reactable = false;
    var countered = 0, reacted = false;
    if (hit && reactable && (amount > 0 || kind === 'strike') && this.canReact(T)) {
      var ch = this.ctl[tgt].react(this, tgt, kind, amount);
      if (ch !== null && ch !== undefined) {
        var b = T.bonded[ch]; b[1] = false;
        var bt = AC(b[0]).bond, t = bt[0], n = bt[1];
        if (t === 'counter') countered = n; else if (t === 'dodge') amount = 0; else amount = Math.max(0, amount - n);
        T.reacts += 1; reacted = true;
        this.say(this.who(tgt) + ' REACT' + (tgt === 0 ? '' : 'S') + ' with ' + AC(b[0]).name + '!');
        if (aTrait(T) === 'whistle') this.draw(tgt, 1);
      }
    }
    if (amount > 0) { T.strain += amount; this.say(this.Pn(tgt) + ' takes ' + amount + ' strain (' + T.strain + '/' + aEnd(T) + ').'); }
    else if (hit) this.say(this.Pn(tgt) + ' takes no strain.');
    var dealt = amount;
    this.checkWinded(tgt);
    if (s.winner !== null) return dealt;
    if (reacted && aTrait(T) === 'storm4') {
      this.say('Storm Within the Hour: the React also deals 1 strain back.');
      this.deal(tgt, src, 1, 'reflect');
      if (s.winner !== null) return dealt;
    }
    if (kind === 'tech' && dealt > 0) {
      if (aTrait(S) === 'check_friends' && S.strain) { if (this.heal(src, 1)) this.say('Check on Friends: ' + this.pn(src) + ' removes 1 strain.'); }
      else if (aTrait(S) === 'wave_mark4') this.exhaustRival(src, 1, 'Wave-Mark');
    }
    if (kind === 'strike' && aTrait(T) === 'silent_fire') { this.say('Silent Fire burns the striker for 1.'); this.deal(tgt, src, 1, 'retaliate'); }
    if (countered) this.deal(tgt, src, countered, 'counter');
    return dealt;
  },
  exhaustRival: function (i, n, why) {
    var R = this.s.p[1 - i];
    for (var k = 0; k < n; k++) {
      var rd = aReady(R); if (!rd.length) break;
      var j = this.ctl[i].exhaustTarget(this, i, rd);
      R.bonded[j][1] = false;
      this.say(why + ': ' + (i === 0 ? "the rival's " : 'your ') + AC(R.bonded[j][0]).name + ' is turned sideways.');
    }
  },
  startTurn: function () {
    var s = this.s; s.turn += 1;
    var i = s.active, p = s.p[i], o = s.p[1 - i];
    this.say({ h: 'Turn ' + s.turn + ' (round ' + this.round() + '): ' + (i === 0 ? 'your turn' : "rival's turn") });
    p.bonded.forEach(function (b) { b[1] = true; });
    o.guard = false; o.reacts = 0;
    p.struck = p.bondedNow = p.evolvedNow = p.playedTech = 0;
    p.sproutUsed = p.tideUsed = p.silenceUsed = false;
    if (aTrait(p) === 'sunward4' && p.strain && aReady(p).length && aTrait(o) !== 'fifteen') {
      var k = this.ctl[i].sunward(this, i);
      if (k !== null && k !== undefined) { p.bonded[k][1] = false; this.heal(i, 1); this.say('Sunward: ' + AC(p.bonded[k][0]).name + ' is turned sideways to remove 1 strain.'); }
    }
    if (s.turn !== 1) this.draw(i, 1);
    var base = (aTrait(p) === 'daring' || aTrait(p) === 'tempest') ? 3 : AR.actions_per_turn;
    if (s.turn === 1) base -= AR.actions_per_turn - AR.first_turn_actions_p1;
    p.actions = base;
  },
  endTurn: function () {
    var s = this.s, i = s.active, p = s.p[i];
    if (aTrait(p) === 'sunset' && !p.playedTech && p.spent.length) {
      var k = this.ctl[i].pickSpent(this, i);
      p.hand.push(p.spent.splice(k, 1)[0]);
      this.say('Sunset Check: ' + (i === 0 ? 'you take ' : 'the rival takes ') + AC(p.hand[p.hand.length - 1]).name + ' back from the spent pile.');
    }
    if (aTrait(p) === 'tempest') p.bonded.forEach(function (b) { b[1] = false; });
    while (p.hand.length > AR.hand_limit) {
      var d = this.ctl[i].discard(this, i, 'limit');
      var c = p.hand.splice(d, 1)[0]; p.spent.push(c);
      this.say((i === 0 ? 'You discard ' : 'The rival discards ') + AC(c).name + ' (hand limit 7).');
    }
    if (s.turn >= 2 * AR.final_round && s.winner === null) {
      var a = s.p[0], b = s.p[1];
      if (a.resolve !== b.resolve) s.winner = a.resolve > b.resolve ? 0 : 1;
      else { var fa = a.strain / aEnd(a), fb = b.strain / aEnd(b); s.winner = Math.abs(fa - fb) < 1e-9 ? null : (fa < fb ? 0 : 1); }
      s.endedBy = 'final_round'; s.over = true;
    }
    s.active = 1 - i;
  },
  bondCost: function (p) { return aTrait(p) === 'daring' ? 2 : 1; },
  tideApplies: function (i) { var p = this.s.p[i]; return aTrait(p) === 'tide_breath' && !p.tideUsed && aReady(this.s.p[1 - i]).length > 0; },
  affordable: function (i, cost) { return aReady(this.s.p[i]).length + (this.tideApplies(i) ? 1 : 0) >= cost; },
  canEvolve: function (i) { var p = this.s.p[i]; if (p.stage >= 3 || p.evolvedNow) return false; return p.bonded.length >= AR.evolve_need[String(p.stage + 1)]; },
  legal: function () {
    var s = this.s, i = s.active, p = s.p[i], acts = [], self = this;
    if (p.actions <= 0) return [['end']];
    if (p.struck < 1) acts.push(['strike']);
    var seen = {};
    p.hand.forEach(function (cid, k) {
      if (seen[cid]) return; seen[cid] = 1;
      if (self.affordable(i, AC(cid).cost)) acts.push(['play', k]);
      if (!p.bondedNow && p.actions >= self.bondCost(p)) {
        if (p.bonded.length < AR.bond_slots[String(p.stage)]) acts.push(['bond', k]);
        else for (var j = 0; j < p.bonded.length; j++) acts.push(['swap', k, j]);
      }
    });
    if (aTrait(p) === 'digest') {
      var seen2 = {};
      p.spent.forEach(function (cid, k) { if (!seen2[cid] && self.affordable(i, AC(cid).cost + 1)) { seen2[cid] = 1; acts.push(['play_spent', k]); } });
    }
    if (this.canEvolve(i)) acts.push(['evolve']);
    acts.push(['end']);
    return acts;
  },
  pay: function (i, cost, payList) {
    var s = this.s, p = s.p[i];
    if (cost <= 0) return;
    if (this.tideApplies(i)) {
      var R = s.p[1 - i], k = this.ctl[i].exhaustTarget(this, i, aReady(R));
      R.bonded[k][1] = false; p.tideUsed = true; cost -= 1;
      this.say('Tide Breath: ' + (i === 0 ? 'you pay 1 with the rival\'s ' : 'the rival pays 1 with your ') + AC(R.bonded[k][0]).name + '.');
    }
    var order = payList || this.ctl[i].payOrder(this, i);
    order.slice(0, cost).forEach(function (k) { p.bonded[k][1] = false; });
  },
  do: function (act) {
    var s = this.s, i = s.active, p = s.p[i], kind = act[0], self = this;
    if (kind === 'end') { p.actions = 0; return; }
    if (kind === 'strike') { p.actions -= 1; p.struck += 1; this.strike(i, 0); return; }
    if (kind === 'play' || kind === 'play_spent') {
      p.actions -= 1;
      var src = kind === 'play' ? p.hand : p.spent;
      var cid = src.splice(act[1], 1)[0], card = AC(cid);
      var cost = card.cost + (kind === 'play_spent' ? 1 : 0);
      this.pay(i, cost, act[2]);
      this.say((i === 0 ? 'You play ' : 'The rival plays ') + card.name + (kind === 'play_spent' ? ' from the spent pile' : '') + (cost ? ' (cost ' + cost + ').' : '.'));
      var reactable = true;
      if (aTrait(p) === 'silence' && !p.silenceUsed) { p.silenceUsed = true; reactable = false; this.say('Three Seconds of Silence: this technique cannot be Reacted to.'); }
      p.playedTech += 1;
      for (var o = 0; o < card.play.length; o++) { this.op(i, card.play[o], reactable); if (s.winner !== null || s.over) return; }
      if (kind === 'play_spent') p.removed.push(cid);
      else if (aTrait(p) === 'sprout' && !p.sproutUsed && p.bonded.length < AR.bond_slots[String(p.stage)]) {
        p.sproutUsed = true; p.bonded.push([cid, false]);
        this.say('Every Leaf Sprouts: ' + card.name + ' becomes a memory (sideways).');
      } else p.spent.push(cid);
      return;
    }
    if (kind === 'bond' || kind === 'swap') {
      p.actions -= this.bondCost(p); p.bondedNow = 1;
      var bc = p.hand.splice(act[1], 1)[0];
      if (kind === 'swap') { var old = p.bonded.splice(act[2], 1)[0]; p.spent.push(old[0]); this.say((i === 0 ? 'You release ' : 'The rival releases ') + AC(old[0]).name + ' to make room.'); }
      p.bonded.push([bc, true]);
      this.say((i === 0 ? 'You BOND ' : 'The rival BONDS ') + AC(bc).name + ': it becomes a memory.');
      if (aTrait(p) === 'warm_flame' && p.strain) { if (this.heal(i, 1)) this.say('Warm Flame: removes 1 strain.'); }
      return;
    }
    if (kind === 'evolve') {
      p.actions -= 1; p.evolvedNow = 1;
      var oldn = aStage(p).name; p.stage += 1;
      this.say({ e: (i === 0 ? 'Your ' : "Rival's ") + oldn + ' EVOLVES into ' + aStage(p).name + '! New trait: ' + aStage(p).tn + '.' });
      return;
    }
    throw new Error('bad action ' + kind);
  },
  strikePower: function (i, bonus) {
    var p = this.s.p[i], amt = AR.strike_base + bonus;
    aReady(p).forEach(function (k) { var b = AC(p.bonded[k][0]).bond; if (b[0] === 'strike') amt += b[1]; });
    return amt;
  },
  strike: function (i, bonus) {
    var amt = this.strikePower(i, bonus);
    this.say((i === 0 ? 'You STRIKE for ' : 'The rival STRIKES for ') + amt + '.');
    this.deal(i, 1 - i, amt, 'strike');
  },
  op: function (i, op, reactable) {
    var s = this.s, p = s.p[i], R = s.p[1 - i], k = op[0], n = op.length > 1 ? op[1] : 0, c, j;
    if (k === 'strain') this.deal(i, 1 - i, n, 'tech', false, reactable);
    else if (k === 'pierce') this.deal(i, 1 - i, n, 'tech', true, reactable);
    else if (k === 'heal') { var h = this.heal(i, n); if (h) this.say(this.Pn(i) + ' removes ' + h + ' strain.'); }
    else if (k === 'draw') this.draw(i, n);
    else if (k === 'ready') { c = 0; p.bonded.forEach(function (b) { if (!b[1] && c < n) { b[1] = true; c++; } }); }
    else if (k === 'exhaust_rival') this.exhaustRival(i, n, 'Effect');
    else if (k === 'extra_strike') this.strike(i, n);
    else if (k === 'recover') {
      for (c = 0; c < n; c++) if (p.spent.length) { j = this.ctl[i].pickSpent(this, i); p.hand.push(p.spent.splice(j, 1)[0]); this.say((i === 0 ? 'You take ' : 'The rival takes ') + AC(p.hand[p.hand.length - 1]).name + ' back to hand.'); }
    } else if (k === 'rival_discard') {
      for (c = 0; c < n; c++) if (R.hand.length) { var x = R.hand.splice(rint(s.rng, R.hand.length), 1)[0]; R.spent.push(x); this.say((i === 0 ? 'The rival discards ' : 'You discard ') + AC(x).name + '.'); }
    } else if (k === 'strain_ready_bonded') this.deal(i, 1 - i, Math.min(n, aReady(p).length), 'tech', false, reactable);
    else if (k === 'strain_if_rival_none_ready') this.deal(i, 1 - i, n + (aReady(R).length ? 0 : op[2]), 'tech', false, reactable);
    else if (k === 'strain_rival_exhausted') this.deal(i, 1 - i, Math.min(n, R.bonded.filter(function (b) { return !b[1]; }).length), 'tech', false, reactable);
    else if (k === 'draw_if_no_strain') { if (p.strain === 0) this.draw(i, n); }
    else if (k === 'loot') {
      this.draw(i, n);
      for (c = 0; c < op[2]; c++) if (p.hand.length) { j = this.ctl[i].discard(this, i, 'loot'); p.deck.unshift(p.hand.splice(j, 1)[0]); }
    } else if (k === 'action') p.actions += n;
    else throw new Error('bad op ' + k);
  }
};

/* --- Partner Duel computer players */
function cardDamage(cid) { return AC(cid).play.reduce(function (a, o) { return a + (DAMAGE_OPS[o[0]] ? o[1] : 0); }, 0); }
function reactOptions(g, me, kind, amount) {   // the REACT boxes that do something here
  var p = g.s.p[me], out = [];
  aReady(p).forEach(function (k) {
    var t = AC(p.bonded[k][0]).bond[0];
    if ((t === 'dodge' && kind === 'strike' && amount > 0) || (t === 'prevent' && amount > 0) || (t === 'techguard' && kind === 'tech' && amount > 0) || (t === 'counter' && kind === 'strike')) out.push(k);
  });
  return out;
}
var BASE_A = {
  react: function (g, me, kind, amount) {
    var p = g.s.p[me], best = null, bv = 0;
    aReady(p).forEach(function (k) {
      var b = AC(p.bonded[k][0]).bond, t = b[0], n = b[1], v;
      if (t === 'dodge' && kind === 'strike') v = amount;
      else if (t === 'prevent' || (t === 'techguard' && kind === 'tech')) v = Math.min(n, amount);
      else if (t === 'counter' && kind === 'strike') v = n * 0.9;
      else return;
      if (v > bv) { best = k; bv = v; }
    });
    return bv >= 1 ? best : null;
  },
  exhaustTarget: function (g, me, rd) { var R = g.s.p[1 - me]; return maxBy(rd, function (k) { return [BOND_VALUE[AC(R.bonded[k][0]).bond[0]]]; }); },
  payOrder: function (g, me) {
    var p = g.s.p[me];
    return sortBy(aReady(p), function (k) { var t = AC(p.bonded[k][0]).bond[0]; return [(t === 'strike' && p.struck) ? 0 : BOND_VALUE[t]]; });
  },
  discard: function (g, me) { var p = g.s.p[me]; return minBy(range(p.hand.length), function (k) { return [AC(p.hand[k]).fam !== 'neutral', cardDamage(p.hand[k])]; }); },
  sunward: function (g, me) { var p = g.s.p[me]; if (p.strain >= 2 || aReady(p).length >= 3) return this.payOrder(g, me)[0]; return null; },
  pickSpent: function (g, me) { var p = g.s.p[me]; return maxBy(range(p.spent.length), function (k) { return [AC(p.spent[k]).cost]; }); }
};
function aRandom() {
  var o = Object.create(BASE_A);
  o.choose = function (g, me, acts) {
    var r = g.s.prng[me], ne = acts.filter(function (a) { return a[0] !== 'end'; });
    if (!ne.length || rnd(r) < 0.05) return ['end'];
    return pick(r, ne);
  };
  o.react = function (g, me, kind, amount) { var x = BASE_A.react(g, me, kind, amount); return rnd(g.s.prng[me]) < 0.6 ? x : null; };
  return o;
}
function aLife(p) { return (p.resolve - 1) * aEnd(p) + aEnd(p) - p.strain; }
function aEval(g, me) {
  if (g.s.winner !== null) return g.s.winner === me ? 1000 : -1000;
  function side(x) {
    var box = x.bonded.reduce(function (a, b) { return a + BOND_VALUE[AC(b[0]).bond[0]] * (b[1] ? 1 : 0.4); }, 0);
    return 6 * x.resolve + 1.2 * aLife(x) + 1.1 * x.bonded.length + box + 0.5 * Math.min(x.hand.length, 6) + 2.5 * x.stage;
  }
  return side(g.s.p[me]) - side(g.s.p[1 - me]);
}
function aGreedy() {
  var o = Object.create(BASE_A);
  o.choose = function (g, me, acts) {
    var best = ['end'], bv = aEval(g, me) - 0.3;
    acts.forEach(function (a) {
      if (a[0] === 'end') return;
      var h = g.clone(); h.do(a);
      var v = aEval(h, me) + rnd(g.s.prng[me]) * 0.01;
      if (v > bv) { best = a; bv = v; }
    });
    return best;
  };
  return o;
}
var HUMAN_A = {   /* questions carry what the page must show, as it is at the moment of asking */
  react: function (g, me, kind, amount) { var p = g.s.p[me], o = reactOptions(g, me, kind, amount); if (!o.length) return null; return ask(g, me, { t: 'react', kind: kind, amount: amount, opts: o, cids: o.map(function (k) { return p.bonded[k][0]; }) }); },
  exhaustTarget: function (g, me, rd) { var R = g.s.p[1 - me]; if (rd.length === 1) return rd[0]; return ask(g, me, { t: 'exhaust', opts: rd, cids: rd.map(function (k) { return R.bonded[k][0]; }) }); },
  payOrder: BASE_A.payOrder,
  discard: function (g, me, why) { return ask(g, me, { t: 'discard', why: why, cards: g.s.p[me].hand.slice() }); },
  sunward: function (g, me) { var p = g.s.p[me], o = aReady(p); return ask(g, me, { t: 'sunward', opts: o, cids: o.map(function (k) { return p.bonded[k][0]; }) }); },
  pickSpent: function (g, me) { var p = g.s.p[me]; if (uniq(p.spent).length === 1) return 0; return ask(g, me, { t: 'spent', cards: p.spent.slice() }); }
};
function playA(f0, f1, pol0, pol1, seed, first) {   // full game, both sides computer (used by the engine check)
  var g = new GameA(initA(f0, f1, seed, first), [pol0, pol1]); g.s.log = null;
  var steps = 0;
  while (!g.s.over) {
    g.startTurn();
    var i = g.s.active;
    while (!g.s.over) {
      var ch = g.ctl[i].choose(g, i, g.legal());
      if (ch[0] === 'end') break;
      g.do(ch);
      if (++steps > 4000) throw new Error('loop');
    }
    if (!g.s.over) g.endTurn();
  }
  return g;
}

/* ================================================================ WILDLANDS */
var BR = BD.rules;
function isCre(cid) { return !!BD.creatures[cid]; }
function isTac(cid) { return !!BD.tactics[cid]; }
function bcard(cid) { return BD.creatures[cid] || BD.tactics[cid]; }
function deckList(did) { return BD.decks[did].cards.slice(); }

function initB(d0, d1, seed, first) {
  var s = { rng: { s: seed | 0 }, prng: [{ s: (seed * 7 + 1) | 0 }, { s: (seed * 7 + 2) | 0 }], cr: {}, nextUid: 0, traps: {},
    round: 0, first: first, cur: first, passed: [false, false], extra: false, winner: null, over: false, endReason: null,
    log: [], lookahead: false, force: null, actionsThisRound: 0, totalActions: 0, clashes: 0, history: [], setup: false };
  var t0 = BD.decks[d0].trail, t1 = BD.decks[d1].trail;
  var pool = Object.keys(BD.lands).sort().filter(function (l) { return l !== t0 && l !== t1; });
  var heart = pick(s.rng, pool);
  s.lands = [t0, heart, t1];
  s.P = [d0, d1].map(function (d) { return { deckId: d, deck: deckList(d), hand: [], discard: [], energy: 0, renown: 0, bond: {} }; });
  s.P.forEach(function (P) { shuffle(s.rng, P.deck); });
  return s;
}

function GameB(s, ctl) { this.s = s; this.ctl = ctl; this.answers = []; }
GameB.prototype = {
  say: function (m) { if (this.s.log) this.s.log.push(m); },
  L: function (loc) { return BD.lands[this.s.lands[loc]]; },
  ln: function (loc) { return this.L(loc).name; },
  cc: function (c) { return BD.creatures[c.fam + '_' + c.stage]; },
  has: function (c, ab) { return this.cc(c).ab.some(function (a) { return a.id === ab; }); },
  name: function (c) { return (c.owner === 0 ? 'your ' : "the rival's ") + this.cc(c).name; },
  Name: function (c) { return (c.owner === 0 ? 'Your ' : "Rival's ") + this.cc(c).name; },
  trail: function (p) { return p === 0 ? 0 : 2; },
  all: function () { var s = this.s; return Object.keys(s.cr).map(Number).sort(function (a, b) { return a - b; }).map(function (k) { return s.cr[k]; }); },
  inplay: function (p, loc) { return this.all().filter(function (c) { return c.loc !== null && (p === null || p === undefined || c.owner === p) && (loc === null || loc === undefined || c.loc === loc); }); },
  den: function (p) { return this.all().filter(function (c) { return c.loc === null && c.owner === p && c.rest > 0; }); },
  clone: function () {
    var log = this.s.log; this.s.log = null;
    var h = new GameB(clone(this.s), this.ctl); this.s.log = log;
    h.s.lookahead = true;
    h.s.rng = { s: Math.floor(rnd(this.s.rng) * 4294967296) | 0 };
    return h;
  },
  draw: function (P, reshuffle) {
    if (!P.deck.length && P.discard.length && reshuffle) { P.deck = P.discard; P.discard = []; shuffle(this.s.rng, P.deck); }
    if (P.deck.length) { P.hand.push(P.deck.pop()); return true; }
    return false;
  },
  room: function (p, loc) { if (this.L(loc).rule_id === 'narrow_ledges') return this.inplay(p, loc).length < 2; return true; },
  habitat: function (c, loc) { if (loc === undefined) loc = c.loc; var hb = BR.habitat_bonus || 0; if (hb && loc !== null && this.L(loc).calls.indexOf(c.fam) >= 0) return hb; return 0; },
  might: function (c) { return this.cc(c).might + this.habitat(c); },
  blockedThrough: function (c, a, b) {
    var lo = Math.min(a, b), hi = Math.max(a, b), self = this;
    for (var mid = lo + 1; mid < hi; mid++) if (this.inplay(1 - c.owner, mid).some(function (e) { return self.has(e, 'rampart'); })) return true;
    return false;
  },
  canMove: function (c) { return !this.has(c, 'rampart'); },
  moveDests: function (c, maxdist, glideOk) {
    if (maxdist === undefined) maxdist = 1; if (glideOk === undefined) glideOk = true;
    if (!this.canMove(c)) return [];
    var any = (glideOk && this.has(c, 'glide')) || this.L(c.loc).rule_id === 'updraft', out = [];
    for (var d = 0; d < 3; d++) {
      if (d === c.loc || !this.room(c.owner, d)) continue;
      if (any || (Math.abs(d - c.loc) <= maxdist && !this.blockedThrough(c, c.loc, d))) out.push(d);
    }
    return out;
  },
  enter: function (c, dest, pushed) {
    var origin = c.loc; c.loc = dest;
    var key = (1 - c.owner) + ',' + dest;
    if (!pushed && this.s.traps[key] !== undefined) {
      var card = this.s.traps[key]; delete this.s.traps[key];
      this.s.P[1 - c.owner].hand.push(card);
      c.loc = origin; c.ready = false;
      this.say('A buried trap at ' + this.ln(dest) + ' sends ' + this.name(c) + ' back!');
      return false;
    }
    return true;
  },
  setup: function () {
    var s = this.s, self = this;
    for (var p = 0; p < 2; p++) {
      var P = s.P[p];
      var s1 = sset(P.deck.filter(isCre)), opts = [];
      s1.forEach(function (h) { s1.forEach(function (t) { if (h !== t || count(P.deck, h) >= 2) opts.push([h, t]); }); });
      var pk = this.ctl[p].pickVanguard(this, p, opts);
      this.say((p === 0 ? 'You pick ' : 'The rival picks ') + BD.creatures[pk[0]].name + ' for the Heart and ' + BD.creatures[pk[1]].name + ' for home.');
      [[pk[0], 1], [pk[1], this.trail(p)]].forEach(function (x) { P.deck.splice(P.deck.indexOf(x[0]), 1); self.place(p, x[0], x[1], true); });
    }
    s.P.forEach(function (P) { for (var k = 0; k < BR.start_hand; k++) self.draw(P); });
    s.setup = true;
  },
  place: function (p, cid, loc, ready) {
    var s = this.s, c = { uid: s.nextUid, owner: p, card: cid, fam: BD.creatures[cid].fam, stage: 1, loc: loc, ready: ready, rest: 0, fresh: false, evolved: false, unb: false };
    s.nextUid += 1; s.cr[c.uid] = c; return c;
  },
  evolveCost: function (c) { var cost = BR.evolve_cost[String(c.stage + 1)]; if (this.L(c.loc).calls.indexOf(c.fam) >= 0) cost = Math.max(1, cost - BR.called_land_discount); return cost; },
  legal: function (p) {
    var s = this.s, P = s.P[p], acts = [['pass']], e = P.energy, self = this;
    if (e >= BR.deploy_cost) {
      var dests = [this.trail(p)];
      for (var i = 0; i < 3; i++) if (this.L(i).rule_id === 'fertile' && i !== this.trail(p)) dests.push(i);
      sset(P.hand.filter(isCre)).forEach(function (cid) { dests.forEach(function (d) { if (self.room(p, d)) acts.push(['deploy', cid, d]); }); });
    }
    this.inplay(p).forEach(function (c) {
      if (!c.fresh && !c.evolved && c.ready && s.round >= (BR.evolve_from_round || 1)) {
        var nxt = c.stage + 1, bonded = P.bond[c.fam];
        if (nxt <= 3 && ((c.stage === 1 && bonded === undefined) || bonded === c.uid) && e >= self.evolveCost(c)) acts.push(['evolve', c.uid]);
      }
      if (!c.ready) return;
      self.moveDests(c).forEach(function (d) { acts.push(['move', c.uid, d]); });
      self.inplay(1 - p, c.loc).forEach(function (t) { acts.push(['clash', c.uid, t.uid]); });
      if (self.has(c, 'lightning_leap') && self.canMove(c)) {
        for (var d = 0; d < 3; d++) if (d !== c.loc && self.room(p, d) && !self.blockedThrough(c, c.loc, d))
          self.inplay(1 - p, d).forEach(function (t) { acts.push(['leap', c.uid, d, t.uid]); });
      }
      if (self.has(c, 'ripple')) self.inplay(1 - p, c.loc).forEach(function (t) { if (t.ready) acts.push(['ripple', c.uid, t.uid]); });
      if (self.has(c, 'splash2') || self.has(c, 'splash3')) self.inplay(1 - p).forEach(function (t) { if (Math.abs(t.loc - c.loc) <= 1 && (t.ready || s.P[1 - p].energy > 0)) acts.push(['splash', c.uid, t.uid]); });
      if (self.has(c, 'leaf_dance') && self.room(p, c.loc)) self.den(p).forEach(function (t) { acts.push(['leaf', c.uid, t.uid]); });
      if (self.has(c, 'bury') && s.traps[p + ',' + c.loc] === undefined) sset(P.hand).forEach(function (cid) { acts.push(['bury', c.uid, cid]); });
    });
    sset(P.hand.filter(isTac)).forEach(function (tid) {
      var t = BD.tactics[tid];
      if (t.cost === null || e < t.cost) return;
      self.tacticTargets(p, tid).forEach(function (tg) { acts.push(['tactic', tid].concat(tg)); });
    });
    return acts;
  },
  tacticTargets: function (p, tid) {
    var s = this.s, mine = this.inplay(p), opp = this.inplay(1 - p), out = [], self = this;
    if (tid === 'static_rush') mine.forEach(function (c) { if (!c.ready) out.push([c.uid]); });
    else if (tid === 'daring_dash') mine.forEach(function (c) { if (c.ready) self.moveDests(c, 1, false).forEach(function (d) { out.push([c.uid, d]); }); });
    else if (tid === 'warm_gathering') {
      var mag = mine.filter(function (c) { return c.fam === 'magmoxling'; }).map(function (c) { return c.loc; });
      if (mag.length) { var mv = mine.filter(function (c) { return mag.indexOf(c.loc) < 0 && self.canMove(c); }); if (mv.length) out.push(mv.slice(0, 2).map(function (c) { return c.uid; })); }
    } else if (tid === 'blue_embers') {
      var mg = mine.filter(function (c) { return c.fam === 'magmoxling'; }).map(function (c) { return c.loc; });
      opp.forEach(function (t) { if (mg.indexOf(t.loc) >= 0 && t.ready) out.push([t.uid]); });
    } else if (tid === 'tailwind') mine.forEach(function (c) { if (self.canMove(c)) for (var d = 0; d < 3; d++) if (d !== c.loc && self.room(p, d)) out.push([c.uid, d]); });
    else if (tid === 'shiny_lure') opp.forEach(function (t) { if (t.stage === 1) [t.loc - 1, t.loc + 1].forEach(function (d) { if (d >= 0 && d < 3 && self.room(1 - p, d)) out.push([t.uid, d]); }); });
    else if (tid === 'regrowth') { if (this.room(p, this.trail(p))) this.den(p).forEach(function (c) { out.push([c.uid]); }); }
    else if (tid === 'morning_dew') { if (s.P[p].deck.length) out.push([]); }
    else if (tid === 'tide_pull') {
      var az = uniq(mine.filter(function (c) { return c.fam === 'azukit'; }).map(function (c) { return c.loc; }));
      opp.forEach(function (t) { if (self.canMove(t)) az.forEach(function (a) { if (Math.abs(t.loc - a) === 1 && self.room(1 - p, a)) out.push([t.uid, a]); }); });
    } else if (tid === 'undertow') { if (s.P[1 - p].energy > 0) out.push([]); }
    else if (tid === 'night_prowl') mine.forEach(function (c) { if (!c.ready && self.canMove(c)) self.moveDests(c, 1, false).forEach(function (d) { out.push([c.uid, d]); }); });
    else if (tid === 'sunset_check') { if (s.P[p].deck.length) out.push([]); }
    return out;
  },
  apply: function (p, a) {
    var s = this.s, P = s.P[p], kind = a[0], c, t, self = this, me = p === 0 ? 'You' : 'The rival';
    if (kind === 'pass') { s.passed[p] = true; this.say(p === 0 ? 'You pass.' : 'The rival passes.'); return; }
    if (kind === 'deploy') {
      P.hand.splice(P.hand.indexOf(a[1]), 1); P.energy -= BR.deploy_cost;
      c = this.place(p, a[1], a[2], false); c.fresh = true;
      this.say(me + ' deploy' + (p ? 's ' : ' ') + this.cc(c).name + ' at ' + this.ln(a[2]) + '.');
      if (this.has(c, 'spark_step')) { s.extra = true; this.say('Spark Step: ' + (p ? 'the rival takes' : 'you take') + ' another action right away.'); }
      return;
    }
    if (kind === 'evolve') {
      c = s.cr[a[1]]; P.energy -= this.evolveCost(c);
      var old = this.cc(c).name;
      c.stage += 1; c.evolved = true; c.ready = false; P.bond[c.fam] = c.uid;
      this.say({ e: (p === 0 ? 'Your ' : "Rival's ") + old + ' EVOLVES into ' + this.cc(c).name + ' at ' + this.ln(c.loc) + '!' });
      return;
    }
    if (kind === 'move') {
      c = s.cr[a[1]]; c.ready = false;
      this.say(this.Name(c) + ' moves from ' + this.ln(c.loc) + ' to ' + this.ln(a[2]) + '.');
      if (this.enter(c, a[2])) this.afterMove(c);
      return;
    }
    if (kind === 'clash') {
      c = s.cr[a[1]]; c.ready = false;
      this.say(this.Name(c) + ' attacks ' + this.name(s.cr[a[2]]) + ' at ' + this.ln(c.loc) + '!');
      this.clash(c, s.cr[a[2]]); return;
    }
    if (kind === 'leap') {
      c = s.cr[a[1]]; c.ready = false;
      this.say('Lightning Leap! ' + this.Name(c) + ' leaps to ' + this.ln(a[2]) + '.');
      if (this.enter(c, a[2])) { t = s.cr[a[3]]; if (t.loc === c.loc) this.clash(c, t); }
      return;
    }
    if (kind === 'tactic') {
      var tc = BD.tactics[a[1]];
      P.hand.splice(P.hand.indexOf(a[1]), 1); P.discard.push(a[1]); P.energy -= tc.cost;
      var tg = (a.length > 2 && typeof a[2] === 'number' && s.cr[a[2]] && tc.id !== 'warm_gathering') ? ' on ' + this.name(s.cr[a[2]]) : '';
      this.say(me + ' play' + (p ? 's ' : ' ') + tc.name + tg + '.');
      this.doTactic(p, a[1], a.slice(2)); return;
    }
    if (kind === 'ripple') { c = s.cr[a[1]]; t = s.cr[a[2]]; c.ready = t.ready = false; this.say('Ripple: ' + this.name(t) + ' becomes Spent.'); return; }
    if (kind === 'splash') {
      c = s.cr[a[1]]; t = s.cr[a[2]]; c.ready = t.ready = false;
      var O = s.P[1 - p];
      if (O.energy > 0) { O.energy -= 1; if (this.has(c, 'splash3')) P.energy += 1; }
      this.say('Splash Pounce: ' + this.name(t) + ' becomes Spent and ' + (p ? 'you lose' : 'the rival loses') + ' Energy.');
      return;
    }
    if (kind === 'leaf') { c = s.cr[a[1]]; t = s.cr[a[2]]; c.ready = false; t.loc = c.loc; t.rest = 0; t.ready = false; this.say('Leaf Dance brings ' + this.name(t) + ' back at ' + this.ln(c.loc) + '.'); return; }
    if (kind === 'bury') { c = s.cr[a[1]]; c.ready = false; P.hand.splice(P.hand.indexOf(a[2]), 1); s.traps[p + ',' + c.loc] = a[2]; this.say(this.Name(c) + ' buries a secret card at ' + this.ln(c.loc) + '.'); return; }
    throw new Error('bad action ' + kind);
  },
  afterMove: function (c) {
    var self = this;
    if (this.has(c, 'gust2') || this.has(c, 'gust3')) {
      var cands = this.inplay(1 - c.owner, c.loc).filter(function (t) { return self.canMove(t) && (t.stage === 1 || (self.has(c, 'gust3') && t.stage < 3)); });
      if (cands.length) {
        var t = maxBy(cands, function (x) { return [x.stage, x.uid]; });
        var dests = [c.loc - 1, c.loc + 1].filter(function (d) { return d >= 0 && d < 3 && self.room(t.owner, d); });
        if (dests.length) { var d = minBy(dests, function (x) { return [Math.abs(x - self.trail(t.owner))]; }); t.loc = d; this.say('Gust Glide pushes ' + this.name(t) + ' to ' + this.ln(d) + '.'); }
      }
    }
  },
  doTactic: function (p, tid, args) {
    var s = this.s, O = s.P[1 - p], self = this;
    if (tid === 'static_rush') s.cr[args[0]].ready = true;
    else if (tid === 'daring_dash' || tid === 'tailwind' || tid === 'night_prowl') { var c0 = s.cr[args[0]]; var from = c0.loc; if (this.enter(c0, args[1])) this.say(this.Name(c0) + ' goes from ' + this.ln(from) + ' to ' + this.ln(args[1]) + '.'); }
    else if (tid === 'warm_gathering') {
      var mag = this.inplay(p).filter(function (c) { return c.fam === 'magmoxling'; }).map(function (c) { return c.loc; });
      args.forEach(function (uid) {
        var c = s.cr[uid];
        if (!mag.length || c.loc === null) return;
        var tgt = minBy(mag, function (m) { return [Math.abs(m - c.loc)]; });
        var d = c.loc + (tgt > c.loc ? 1 : -1);
        if (self.room(p, d) && !self.blockedThrough(c, c.loc, d)) { var f = c.loc; if (self.enter(c, d)) self.say(self.Name(c) + ' moves from ' + self.ln(f) + ' to ' + self.ln(d) + '.'); }
      });
    } else if (tid === 'blue_embers') s.cr[args[0]].ready = false;
    else if (tid === 'shiny_lure' || tid === 'tide_pull') { s.cr[args[0]].loc = args[1]; this.say(this.Name(s.cr[args[0]]) + ' is pulled to ' + this.ln(args[1]) + '.'); }
    else if (tid === 'regrowth') { var r = s.cr[args[0]]; r.loc = this.trail(p); r.rest = 0; r.ready = false; }
    else if (tid === 'morning_dew') this.draw(s.P[p]);
    else if (tid === 'undertow') O.energy = Math.max(0, O.energy - 1);
    else if (tid === 'sunset_check') {
      var P = s.P[p], top = [];
      for (var k = 0; k < 2; k++) if (P.deck.length) top.push(P.deck.pop());
      if (top.length) {
        var keep = s.lookahead ? top[0] : this.ctl[p].pickCard(this, p, top);
        top.splice(top.indexOf(keep), 1); P.hand.push(keep);
        P.deck = top.concat(P.deck);
      }
    }
  },
  boostOf: function (cid, me, defending) {
    if (cid === null || cid === undefined) return 0;
    if (isCre(cid)) return BR.creature_card_boost;
    return BD.tactics[cid].boost;
  },
  clashBase: function (att, dfn) {
    var self = this, sa = this.might(att), sd = this.might(dfn);
    if (this.inplay(dfn.owner, dfn.loc).some(function (x) { return x.uid !== dfn.uid && self.has(x, 'shelter'); })) sd += 1;
    return [sa, sd];
  },
  clash: function (att, dfn) {
    var s = this.s, p = att.owner, q = dfn.owner, land = this.L(att.loc), ca = null, cd = null, self = this;
    if (!s.lookahead) { ca = this.ctl[p].commit(this, p, att, dfn, true); cd = this.ctl[q].commit(this, q, dfn, att, false); }
    [[p, ca], [q, cd]].forEach(function (x) { if (x[1] !== null && x[1] !== undefined) { var h = s.P[x[0]].hand; h.splice(h.indexOf(x[1]), 1); } });
    if (ca === undefined) ca = null; if (cd === undefined) cd = null;
    [[p, att, 'a'], [q, dfn, 'd']].forEach(function (x) {
      var who = x[0], me = x[1], side = x[2], hand = s.P[who].hand;
      if (self.has(me, 'foresight') && !s.lookahead && hand.length) {
        var cur = side === 'a' ? ca : cd, dfd = side === 'd';
        var best = maxBy(hand, function (c) { return [self.boostOf(c, me, dfd)]; });
        if (self.boostOf(best, me, dfd) > self.boostOf(cur, me, dfd)) {
          hand.splice(hand.indexOf(best), 1); if (cur !== null) hand.push(cur);
          if (side === 'a') ca = best; else cd = best;
          self.say('Foresight: ' + (who === 0 ? 'you swap' : 'the rival swaps') + ' the clash card for ' + bcard(best).name + '.');
        }
      }
    });
    var bb = this.clashBase(att, dfn), ba = bb[0], bd = bb[1];
    var sa = ba + this.boostOf(ca, att, false), sd = bd + this.boostOf(cd, dfn, true);
    if (s.force !== null) sd = { win: sa - 1, lose: sa + 1, tie: sa }[s.force];
    [[p, ca], [q, cd]].forEach(function (x) { if (x[1] !== null) s.P[x[0]].discard.push(x[1]); });
    s.clashes += 1;
    var cn = function (c) { return c === null ? 'no card' : bcard(c).name + ' (+' + self.boostOf(c) + ')'; };
    this.say({ c: 'CLASH at ' + land.name + ': ' + this.Name(att) + ' ' + sa + ' vs ' + this.name(dfn) + ' ' + sd + '.  Cards: ' + cn(ca) + ' / ' + cn(cd) + '.' });
    if (sa === sd && land.rule_id === 'deep_cover' && s.force === null) { sd += 0.5; this.say('Deep Cover: the defender wins ties in the Dark Forest.'); }
    if (sa > sd) {
      this.lose(dfn, att, sa - sd, true);
      if (this.has(att, 'storm_chain')) { s.extra = true; this.say('Storm Chain: another action right away!'); }
    } else if (sd > sa) {
      this.lose(att, dfn, sd - sa, false);
      var others = this.inplay(p, dfn.loc).filter(function (e) { return e.uid !== att.uid; });
      if (this.has(dfn, 'stomp2')) { others.forEach(function (e) { e.ready = false; }); if (others.length) this.say('Blue Flame Stomp: every other enemy there becomes Spent.'); }
      if (this.has(dfn, 'stomp3')) others.forEach(function (e) { if (e.stage === 1) { self.tire(e, false); self.say('Blue Flame Stomp tires ' + self.name(e) + '.'); } else e.ready = false; });
    } else { dfn.ready = false; this.say('Tie: nothing else happens.'); }
  },
  lose: function (loser, winner, margin, defending) {
    var s = this.s;
    if (defending && this.has(loser, 'warm_stones') && margin <= 1) { loser.ready = false; this.say('Warm Stones: ' + this.name(loser) + ' holds on (lost by only 1).'); return; }
    if (!defending) {
      var home = this.trail(loser.owner);
      if (loser.loc !== home) { var d = loser.loc + (home > loser.loc ? 1 : -1); if (this.room(loser.owner, d)) loser.loc = d; }
      loser.ready = false;
      this.say(this.Name(loser) + ' loses the attack and is pushed back to ' + this.ln(loser.loc) + '.');
      return;
    }
    var clamp = this.has(winner, 'clamp');
    if (this.tire(loser, clamp)) {
      var gain = BR.attacker_win_renown || 1;
      s.P[winner.owner].renown += gain;
      this.say(this.Name(loser) + ' is Tired and goes to the Den. ' + (winner.owner === 0 ? 'You gain ' : 'The rival gains ') + gain + ' Renown.' + (clamp ? ' (Amberbone Clamp: it rests one extra round.)' : ''));
    }
  },
  tire: function (c, clamp) {
    if (this.has(c, 'unbroken') && !c.unb) { c.unb = true; c.ready = false; this.say('Unbroken: ' + this.name(c) + ' stays where it is.'); return false; }
    c.loc = null; c.ready = false; c.rest = 1 + (clamp ? 1 : 0);
    return true;
  },
  presence: function (p, loc) {
    var self = this, vals = this.inplay(p, loc).map(function (c) { return self.cc(c).might + self.habitat(c) + (self.has(c, 'rampart') ? 1 : 0); });
    if (!vals.length) return 0;
    return Math.max.apply(null, vals) + (vals.length - 1);
  },
  landValue: function (loc) { var l = this.L(loc), v = l.renown; if (l.rule_id === 'tides' && this.s.round % 2 === 0) v = l.renown_even_rounds; if (this.s.round >= BR.rising_wilds_from_round) v += BR.rising_wilds_bonus; return v; },
  holder: function (loc) { var a = this.presence(0, loc), b = this.presence(1, loc); return a > b ? 0 : (b > a ? 1 : null); },
  startRound: function () {
    var s = this.s, self = this;
    s.round += 1; s.passed = [false, false]; s.actionsThisRound = 0;
    this.all().forEach(function (c) { c.ready = c.loc !== null; c.fresh = c.evolved = c.unb = false; });
    this.say({ h: 'Round ' + s.round + ' of ' + BR.max_rounds });
    this.all().forEach(function (c) { if (c.loc === null && c.rest > 0) { c.rest -= 1; if (c.rest === 0) self.returnCreature(c); } });
    s.P.forEach(function (P, i) {
      var bank = Math.min(P.energy, BR.energy_bank_max);
      if (self.inplay(1 - i).some(function (c) { return self.has(c, 'deep_tide'); })) bank = 0;
      if (s.round === 1) bank = 0;
      P.energy = bank + BR.energy_per_round;
      if (s.round > 1) for (var k = 0; k < BR.draw_per_round; k++) self.draw(P, true);
    });
    if (s.round > 1) { var r0 = s.P[0].renown, r1 = s.P[1].renown; s.first = r0 < r1 ? 0 : (r1 < r0 ? 1 : 1 - s.first); }
    s.cur = s.first;
    this.say((s.first === 0 ? 'You act' : 'The rival acts') + ' first. Energy: you ' + s.P[0].energy + ', rival ' + s.P[1].energy + '.');
  },
  returnCreature: function (c) {
    var p = c.owner, self = this, opts = [this.trail(p)];
    if (this.has(c, 'tireless')) opts = [0, 1, 2];
    else this.inplay(p).forEach(function (v) { if (self.has(v, 'gentle')) opts.push(v.loc); });
    opts = opts.filter(function (o) { return self.room(p, o); });
    if (!opts.length) { c.rest = 1; return; }
    c.loc = this.s.lookahead ? opts[0] : this.ctl[p].pickReturn(this, p, c, opts);
    c.ready = true;
    this.say(this.Name(c) + ' comes back at ' + this.ln(c.loc) + '.');
  },
  endRound: function () {
    var s = this.s, self = this, held = [null, null, null];
    for (var loc = 0; loc < 3; loc++) {
      var h = this.holder(loc); held[loc] = h;
      if (h !== null && loc !== this.trail(h)) {
        var v = this.landValue(loc);
        if (this.inplay(h, loc).some(function (c) { return self.has(c, 'old_growth'); })) v += 1;
        if (BR.uncontested_value !== null && !this.inplay(1 - h, loc).length && !(BR.glory_heart_only && loc !== 1)) v = Math.min(v, BR.uncontested_value);
        s.P[h].renown += v;
        this.say((h === 0 ? 'You hold ' : 'The rival holds ') + this.ln(loc) + ' (' + this.presence(0, loc) + ' vs ' + this.presence(1, loc) + '): +' + v + ' Renown.');
      }
    }
    s.history.push([s.P[0].renown, s.P[1].renown, held]);
    var r0 = s.P[0].renown, r1 = s.P[1].renown;
    this.say({ h: 'End of round ' + s.round + '. Renown: you ' + r0 + ', rival ' + r1 + '.' });
    if ((r0 >= BR.renown_to_win || r1 >= BR.renown_to_win) && r0 !== r1) { s.winner = r0 > r1 ? 0 : 1; s.over = true; s.endReason = 'goal'; }
    else if (s.round >= BR.max_rounds) {
      s.over = true;
      if (r0 !== r1) { s.winner = r0 > r1 ? 0 : 1; s.endReason = 'final_round'; }
      else { var h0 = count(held, 0), h1 = count(held, 1); s.winner = h0 === h1 ? null : (h0 > h1 ? 0 : 1); s.endReason = s.winner === null ? 'draw' : 'tiebreak'; }
    }
  },
  /* the turn loop, split in steps so a person can take part */
  actor: function () { var s = this.s; if (s.passed[s.cur]) s.cur = 1 - s.cur; return s.cur; },
  act: function (p, a) {
    var s = this.s;
    this.apply(p, a);
    s.actionsThisRound += 1; s.totalActions += 1;
    if (s.actionsThisRound > 200) throw new Error('round did not end');
    if (s.extra) { s.extra = false; return; }
    if (!s.passed[1 - p]) s.cur = 1 - p;
  }
};

/* --- Wildlands computer players */
function bRandom() {
  return {
    choose: function (g, p, acts) { var r = g.s.prng[p]; if (acts.length > 1 && rnd(r) < 0.85) return pick(r, acts.slice(1)); return acts[0]; },
    commit: function (g, p) { var h = g.s.P[p].hand; if (h.length && rnd(g.s.prng[p]) < 0.5) return pick(g.s.prng[p], h); return null; },
    pickCard: function (g, p, cards) { return pick(g.s.prng[p], cards); },
    pickReturn: function (g, p, c, opts) { return pick(g.s.prng[p], opts); },
    pickVanguard: function (g, p, opts) { return pick(g.s.prng[p], opts); }
  };
}
var W_BAL = { ren: 10, hold: 6, might: 1.5, den: -2, evo: 2, hand: 0.8, en: 0.4, rdy: 0.3, clash: 0.0, home: 0.0 };
function bGreedy() {
  var w = W_BAL, pool = {}, noise = 0.4;
  function evaluate(g, p) {
    var q = 1 - p, s = g.s, v = w.ren * (s.P[p].renown - s.P[q].renown);
    for (var loc = 0; loc < 3; loc++) {
      var h = g.holder(loc);
      if (h !== null && loc !== g.trail(h)) v += g.landValue(loc) * w.hold * (h === p ? 1 : -1);
      if (h === p && loc === g.trail(p)) v += w.home;
    }
    g.all().forEach(function (c) {
      var sign = c.owner === p ? 1 : -1;
      if (c.loc === null) v += sign * w.den * c.rest;
      else v += sign * (w.might * g.might(c) + w.evo * (c.stage - 1) + (c.ready ? w.rdy : 0));
    });
    v += w.hand * (s.P[p].hand.length - s.P[q].hand.length);
    v += w.en * (Math.min(s.P[p].energy, 2) - Math.min(s.P[q].energy, 2));
    return v;
  }
  function cdf(g, q) {
    var did = g.s.P[q].deckId;
    if (!pool[did]) { var b = deckList(did).map(function (c) { return g.boostOf(c); }).sort(function (a, c) { return a - c; }); pool[did] = function (x) { return x >= 0 ? b.filter(function (y) { return y <= x; }).length / b.length : 0; }; }
    return pool[did];
  }
  function probs(g, p, att, dfn, attLoc) {
    var ma = g.cc(att).might + g.habitat(att, attLoc), md = g.might(dfn);
    if (g.inplay(dfn.owner, dfn.loc).some(function (x) { return x.uid !== dfn.uid && g.has(x, 'shelter'); })) md += 1;
    var hand = g.s.P[p].hand, m = hand.length ? Math.max.apply(null, hand.map(function (c) { return g.boostOf(c, att, false); })) : 0;
    var k = ma + m - md, h = g.s.P[1 - p].hand.length, F = cdf(g, 1 - p);
    if (k <= 0) return [0, (k === 0 && h === 0) ? 1 : (k === 0 ? Math.pow(F(0), h) : 0)];
    var pw = h ? Math.pow(F(k - 1), h) : 1, pt = h ? Math.pow(F(k), h) - Math.pow(F(k - 1), h) : 0;
    if (g.L(dfn.loc).rule_id === 'deep_cover') pt = 0;
    return [pw, pt];
  }
  function clashValue(g, p, a) {
    var att = g.s.cr[a[1]], dfn, loc;
    if (a[0] === 'clash') { dfn = g.s.cr[a[2]]; loc = att.loc; } else { dfn = g.s.cr[a[3]]; loc = a[2]; }
    var pr = probs(g, p, att, dfn, loc), pw = Math.min(1, Math.max(0, pr[0])), pt = Math.min(1 - pw, Math.max(0, pr[1])), pl = 1 - pw - pt, v = 0;
    [['win', pw], ['tie', pt], ['lose', pl]].forEach(function (o) {
      if (o[1] <= 0) return;
      var h = g.clone(); h.s.force = o[0]; h.apply(p, a); h.s.force = null;
      v += o[1] * evaluate(h, p);
    });
    return v;
  }
  return {
    evaluate: evaluate,
    choose: function (g, p, acts) {
      if (acts.length === 1) return acts[0];
      var best = acts[0], bv = evaluate(g, p);
      for (var i = 1; i < acts.length; i++) {
        var a = acts[i], v;
        if (a[0] === 'clash' || a[0] === 'leap') v = clashValue(g, p, a) + w.clash;
        else { var h = g.clone(); h.apply(p, a); v = evaluate(h, p); }
        v += rnd(g.s.prng[p]) * noise;
        if (v > bv) { best = a; bv = v; }
      }
      return best;
    },
    commit: function (g, p, me, foe, attacking) {
      var hand = g.s.P[p].hand;
      if (!hand.length) return null;
      var ab = attacking ? g.clashBase(me, foe) : g.clashBase(foe, me), diff = attacking ? ab[0] - ab[1] : ab[1] - ab[0];
      if (diff >= 3) return null;
      var need = 2 - diff;
      var cands = sortBy(hand, function (c) { return [g.boostOf(c, me, !attacking), isCre(c)]; });
      for (var i = 0; i < cands.length; i++) if (g.boostOf(cands[i], me, !attacking) >= need) return cands[i];
      if (!attacking && me.stage >= 2) return cands[cands.length - 1];
      if (rnd(g.s.prng[p]) < 0.15) return cands[0];
      return null;
    },
    pickCard: function (g, p, cards) { return maxBy(cards, function (c) { return [isTac(c), g.boostOf(c)]; }); },
    pickReturn: function (g, p, c, opts) {
      var best = opts[0], bv = -1e9;
      opts.forEach(function (o) { var h = g.clone(), hc = h.s.cr[c.uid]; hc.loc = o; hc.ready = true; var v = evaluate(h, p); if (v > bv) { best = o; bv = v; } });
      return best;
    },
    pickVanguard: function (g, p, opts) {
      var best = opts[0], bv = -1e9;
      opts.forEach(function (o) {
        var fh = BD.creatures[o[0]].fam, ft = BD.creatures[o[1]].fam;
        var v = (g.L(1).calls.indexOf(fh) >= 0 ? 1 : 0) + (g.L(g.trail(p)).calls.indexOf(ft) >= 0 ? 0.5 : 0) + rnd(g.s.prng[p]);
        if (v > bv) { best = o; bv = v; }
      });
      return best;
    }
  };
}
var HUMAN_B = {
  commit: function (g, p, me, foe, attacking) {
    if (!g.s.P[p].hand.length) return null;
    var b = attacking ? g.clashBase(me, foe) : g.clashBase(foe, me);
    return ask(g, p, { t: 'commit', attacking: attacking, hand: uniq(g.s.P[p].hand), land: g.ln(me.loc), mine: g.cc(me).name, foe: g.cc(foe).name, mm: attacking ? b[0] : b[1], fm: attacking ? b[1] : b[0] });
  },
  pickCard: function (g, p, cards) { return ask(g, p, { t: 'pick', cards: cards.slice() }); },
  pickReturn: function (g, p, c, opts) { var u = uniq(opts); if (u.length === 1) return u[0]; return ask(g, p, { t: 'return', name: g.cc(c).name, opts: u, lands: u.map(function (l) { return g.ln(l); }) }); },
  pickVanguard: function (g, p, opts) { return ask(g, p, { t: 'vanguard', opts: opts }); }
};
function playB(d0, d1, pol0, pol1, seed, first) {
  var g = new GameB(initB(d0, d1, seed, first || 0), [pol0, pol1]); g.s.log = null;
  g.setup();
  while (!g.s.over) {
    g.startRound();
    while (!(g.s.passed[0] && g.s.passed[1])) { var p = g.actor(); g.act(p, g.ctl[p].choose(g, p, g.legal(p))); }
    g.endRound();
  }
  return g;
}
if (typeof module !== 'undefined' && module.exports) module.exports = { DATA: DATA, initA: initA, GameA: GameA, aRandom: aRandom, aGreedy: aGreedy, playA: playA, initB: initB, GameB: GameB, bRandom: bRandom, bGreedy: bGreedy, playB: playB, Need: Need };

/* ================================================================ page: example cards + the two demo matches */
(function () {
  if (typeof document === 'undefined') return;
  var FC = { sparkusk: '#d9a400', magmoxling: '#e0662a', fluttox: '#5c9fd6', veldfawn: '#3f9b4a', azukit: '#2a7fc4', bonepup: '#9c7a55', neutral: '#8a65c7' };
  var ROMAN = ['', 'I', 'II', 'III'];
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function pic(art, cls) { return '<img class="' + (cls || 'kc-img') + '" loading="lazy" decoding="async" alt="" src="img/' + art[0] + '" style="object-position:' + Math.round(art[1] * 100) + '% ' + Math.round(art[2] * 100) + '%">'; }
  function famName(f) { return f === 'neutral' ? 'Trail card' : AD.fams[f].name; }

  /* ---------- card faces */
  function techCard(cid, extra) {
    var c = AD.cards[cid];
    return '<div class="kc' + (extra || '') + '" style="--fc:' + FC[c.fam] + '"><div class="kc-a">' + pic(c.art) + '<span class="kc-cost" title="Cost">' + c.cost + '</span></div>' +
      '<div class="kc-h"><b>' + esc(c.name) + '</b><small>' + (c.fam === 'neutral' ? 'Trail card (any deck)' : esc(AD.fams[c.fam].name) + ' technique') + (c.sig ? ' · Signature' : '') + '</small></div>' +
      '<div class="kc-bx"><i>PLAY</i>' + esc(c.ptxt) + '</div><div class="kc-bx kc-bond"><i>BOND (memory box)</i>' + esc(c.btxt) + '</div></div>';
  }
  function partnerCard(fam, st, extra) {
    var r = AD.stages[fam + ':' + st], need = { 1: 'Evolve at ' + AD.rules.evolve_need['2'] + ' memories', 2: 'Evolve at ' + AD.rules.evolve_need['3'] + ' memories', 3: 'Final stage' }[st];
    var hearts = ''; for (var k = 0; k < r.end; k++) hearts += '&#9829;';
    return '<div class="kc kc-p' + (extra || '') + '" style="--fc:' + FC[fam] + '"><div class="kc-a">' + pic(r.art) + '<span class="kc-st">Stage ' + ROMAN[st] + '</span></div>' +
      '<div class="kc-h"><b>' + esc(r.name) + '</b><small>' + esc(cap(r.el[0]) + ' / ' + cap(r.el[1]) + ' · ' + r.land) + '</small></div>' +
      '<div class="kc-stat"><span class="hearts">' + hearts + '</span> Endurance ' + r.end + '</div><div class="kc-stat">Bond slots ' + r.slots + ' <em>' + need + '</em></div>' +
      '<div class="kc-bx"><i>' + esc(r.tn.toUpperCase()) + '</i>' + esc(r.tt) + '</div></div>';
  }
  function creCard(cid, extra) {
    var c = BD.creatures[cid];
    return '<div class="kc' + (extra || '') + '" style="--fc:' + FC[c.fam] + '"><div class="kc-a">' + pic(c.art) + '<span class="kc-cost kc-might" title="Might">' + c.might + '</span><span class="kc-st">Stage ' + c.stage + '</span></div>' +
      '<div class="kc-h"><b>' + esc(c.name) + '</b><small>' + esc(c.cat) + ' · Might ' + c.might + '</small></div>' +
      c.ab.map(function (a) { return '<div class="kc-bx"><i>' + esc(a.name.toUpperCase()) + (a.sig ? ' · SIGNATURE' : '') + '</i>' + esc(a.text) + '</div>'; }).join('') +
      '<div class="kc-foot">Habitat: +1 Might on ' + esc(c.home) + (c.stage === 1 ? ' · Clash card: +1' : '') + '</div></div>';
  }
  function tacCard(tid, extra) {
    var t = BD.tactics[tid];
    return '<div class="kc' + (extra || '') + '" style="--fc:' + FC[t.fam] + '"><div class="kc-a">' + pic(t.art) + '<span class="kc-cost kc-en" title="Energy cost">' + t.cost + '</span></div>' +
      '<div class="kc-h"><b>' + esc(t.name) + '</b><small>' + esc(BD.famnames[t.fam]) + ' tactic</small></div>' +
      '<div class="kc-bx"><i>ACTION · ' + t.cost + ' ENERGY</i>' + esc(t.text) + '</div><div class="kc-bx kc-bond"><i>CLASH</i>Commit face down in a clash: +' + t.boost + ' Boost.</div>' +
      '<div class="kc-foot">Use it as an action OR as a clash card, never both.</div></div>';
  }
  function landCard(lid, extra) {
    var l = BD.lands[lid], calls = l.calls.length ? 'Calls ' + l.calls.map(function (f) { return BD.famnames[f]; }).join(', ') + ' (Habitat +1)' : 'Calls no family';
    var ren = l.renown_even_rounds ? l.renown + ' (odd rounds) / ' + l.renown_even_rounds + ' (even rounds)' : String(l.renown);
    return '<div class="kc kc-land' + (extra || '') + '"><div class="kc-a">' + pic(['lands/' + lid + '.webp', .5, .5]) + '<span class="kc-cost kc-ren" title="Renown">' + l.renown + '</span></div>' +
      '<div class="kc-h"><b>' + esc(l.name) + '</b><small>Land · Renown ' + ren + '</small></div><div class="kc-stat">' + esc(calls) + '</div>' +
      (l.rule_id !== 'none' ? '<div class="kc-bx"><i>' + esc(l.rule_name.toUpperCase()) + '</i>' + esc(l.text) + '</div>' : '<div class="kc-bx">No special rule.</div>') + '</div>';
  }
  function bAny(cid, extra) { return BD.creatures[cid] ? creCard(cid, extra) : tacCard(cid, extra); }

  /* example cards in the rules */
  document.querySelectorAll('[data-card]').forEach(function (el) {
    var v = el.getAttribute('data-card').split(':');
    el.innerHTML = v[0] === 'at' ? techCard(v[1]) : v[0] === 'ap' ? partnerCard(v[1], +v[2]) : v[0] === 'bc' ? creCard(v[1]) : v[0] === 'bt' ? tacCard(v[1]) : landCard(v[1]);
  });

  /* ---------- shared step runner: a step that needs a person's answer is undone, asked, then replayed */
  function tryStep(ui, fn) {
    var g = ui.g, snap = clone(g.s);
    g.answers = ui.given.slice();
    try { fn(); ui.given = []; ui.q = null; ui.seq = (ui.seq || 0) + 1; return true; }
    catch (e) { if (e instanceof Need) { g.s = snap; ui.q = { q: e.q, fn: fn }; return false; } throw e; }
  }
  function answer(ui, v, flow) { ui.given.push(v); var fn = ui.q.fn; ui.q = null; if (tryStep(ui, fn)) flow(ui); else ui.render(); }
  function watch(ui) { if (!window.IntersectionObserver) { ui.vis = true; return; } var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { ui.vis = true; io.disconnect(); } }, { rootMargin: '300px' }); io.observe(ui.root); }
  function later(ui, fn, ms) { var tk = ui.token, sq = ui.seq; setTimeout(function () { if (tk === ui.token && sq === ui.seq && !ui.q) fn(); }, ms); }   /* stale timers do nothing */
  function logHtml(log) {
    return log.slice(-160).map(function (m) {
      if (typeof m === 'string') return '<li>' + esc(m) + '</li>';
      if (m.h) return '<li class="lh">' + esc(m.h) + '</li>';
      if (m.e) return '<li class="le">' + esc(m.e) + '</li>';
      return '<li class="lc">' + esc(m.c) + '</li>';
    }).join('');
  }
  function btn(label, data, cls, dis) { return '<button type="button" class="pb' + (cls ? ' ' + cls : '') + '" data-do="' + esc(JSON.stringify(data)) + '"' + (dis ? ' disabled' : '') + '>' + label + '</button>'; }
  function opts(sel, list, val) { return list.map(function (x) { return '<option value="' + x[0] + '"' + (x[0] === val ? ' selected' : '') + '>' + esc(x[1]) + '</option>'; }).join(''); }
  function endBanner(winner, text) {
    var t = winner === 0 ? 'You win!' : winner === 1 ? 'The rival wins.' : 'It is a draw.';
    return '<div class="win ' + (winner === 0 ? 'yes' : '') + '"><b>' + t + '</b><span>' + esc(text) + '</span><button type="button" class="btn" data-new>Play again</button></div>';
  }

  /* ================================================================ PARTNER DUEL demo */
  function DuelUI(root) {
    this.root = root; this.token = 0; this.you = 'sparkusk'; this.rival = 'random';
    var self = this;
    root.addEventListener('click', function (e) {
      var b = e.target.closest('button,[data-mem]'); if (!b || !root.contains(b)) return; self.vis = true;
      if (b.hasAttribute('data-new')) return self.start();
      if (b.hasAttribute('data-mem')) return self.tapMem(+b.getAttribute('data-mem'));
      if (b.hasAttribute('data-do')) self.click(JSON.parse(b.getAttribute('data-do')));
    });
    root.addEventListener('change', function (e) { if (e.target.name === 'you') self.you = e.target.value; if (e.target.name === 'rival') self.rival = e.target.value; });
    watch(this);
    this.start();
  }
  DuelUI.prototype = {
    start: function () {
      this.token++;
      var fams = AD.order, rv = this.rival === 'random' ? fams[Math.floor(Math.random() * fams.length)] : this.rival;
      var seed = (Math.random() * 2147483647) | 0, first = Math.random() < 0.5 ? 0 : 1;
      this.g = new GameA(initA(this.you, rv, seed, first), [HUMAN_A, aGreedy()]);
      this.g.s.phase = 'start'; this.given = []; this.q = null; this.pay = null;
      this.g.say({ h: 'New match: your ' + AD.fams[this.you].name + ' vs the rival\'s ' + AD.fams[rv].name + '. ' + (first === 0 ? 'You go first.' : 'The rival goes first.') });
      this.flow();
    },
    flow: function () {
      var self = this, g = this.g, s = g.s;
      this.render();
      if (s.over || this.q) return;
      if (s.phase === 'start') return later(this, function () { if (tryStep(self, function () { g.startTurn(); g.s.phase = 'act'; })) self.flow(); else self.render(); }, s.active === 1 ? 500 : 150);
      if (s.active === 1) return later(this, function () {
        if (tryStep(self, function () { var ch = g.ctl[1].choose(g, 1, g.legal()); if (ch[0] === 'end') { g.endTurn(); g.s.phase = 'start'; } else g.do(ch); })) self.flow(); else self.render();
      }, 850);
      if (s.p[0].actions <= 0) return later(this, function () { if (g.s.active === 0 && g.s.phase === 'act' && !g.s.over) self.endTurn(); }, 500);
    },
    endTurn: function () { var g = this.g, self = this; if (tryStep(this, function () { g.do(['end']); g.endTurn(); g.s.phase = 'start'; })) this.flow(); else this.render(); },
    act: function (a) { var g = this.g; if (tryStep(this, function () { g.do(a); })) this.flow(); else this.render(); },
    click: function (d) {
      var g = this.g, s = g.s, p = s.p[0];
      if (d.q !== undefined) return answer(this, d.q, function (ui) { ui.flow(); });
      if (d.cancel) { this.pay = null; this.swap = null; return this.render(); }
      if (d.end) return this.endTurn();
      if (d.a === 'strike' || d.a === 'evolve') return this.act([d.a]);
      if (d.a === 'bond') return this.act(['bond', d.k]);
      if (d.a === 'swapask') { this.swap = d.k; return this.render(); }
      if (d.a === 'swap') { this.swap = null; return this.act(['swap', d.k, d.j]); }
      if (d.a === 'play' || d.a === 'play_spent') {
        var cid = (d.a === 'play' ? p.hand : p.spent)[d.k], cost = AC(cid).cost + (d.a === 'play_spent' ? 1 : 0);
        var need = Math.max(0, cost - (g.tideApplies(0) && cost > 0 ? 1 : 0)), rd = aReady(p);
        if (need === 0 || rd.length === need) return this.act([d.a, d.k, need ? rd : []]);
        this.pay = { a: d.a, k: d.k, need: need, sel: [] }; return this.render();
      }
      if (d.pay) { var P = this.pay; this.pay = null; return this.act([P.a, P.k, P.sel]); }
    },
    tapMem: function (j) {
      var P = this.pay; if (!P) return;
      var i = P.sel.indexOf(j);
      if (i >= 0) P.sel.splice(i, 1); else if (P.sel.length < P.need && this.g.s.p[0].bonded[j][1]) P.sel.push(j);
      this.render();
    },
    side: function (i) {
      var g = this.g, s = g.s, p = s.p[i], st = aStage(p), self = this, P = this.pay;
      var res = ''; for (var r = 0; r < AR.resolve; r++) res += '<span class="tok' + (r < p.resolve ? ' on' : '') + '"></span>';
      var pct = Math.min(100, Math.round(100 * p.strain / st.end));
      var mem = p.bonded.map(function (b, j) {
        var c = AC(b[0]), pickable = i === 0 && P && b[1];
        return '<button type="button" class="mem' + (b[1] ? '' : ' ex') + (pickable ? ' pick' : '') + (i === 0 && P && P.sel.indexOf(j) >= 0 ? ' sel' : '') + '" style="--fc:' + FC[c.fam] + '"' + (i === 0 ? ' data-mem="' + j + '"' : '') + (pickable ? '' : ' tabindex="-1"') + '>' +
          pic(c.art, 'mem-img') + '<b>' + esc(c.name) + '</b><small>' + esc(c.btxt) + '</small><em>' + (b[1] ? 'upright' : 'sideways') + '</em></button>';
      }).join('');
      var slots = AR.bond_slots[String(p.stage)];
      for (var k = p.bonded.length; k < slots; k++) mem += '<span class="mem empty">empty slot</span>';
      var head = '<div class="pinfo" style="--fc:' + FC[p.fam] + '">' + pic(st.art, 'pimg') +
        '<div class="pt"><b>' + (i === 0 ? 'You: ' : 'Rival: ') + esc(st.name) + '</b><small>Stage ' + ROMAN[p.stage] + ' · ' + esc(st.tn) + '</small>' +
        '<div class="bar" title="Strain"><i style="width:' + pct + '%"></i><span>Strain ' + p.strain + ' / ' + st.end + '</span></div>' +
        '<div class="meta">Resolve ' + res + ' <span>Hand ' + p.hand.length + ' · Deck ' + p.deck.length + ' · Spent ' + p.spent.length + '</span></div></div>' +
        '<details class="trait"><summary>Trait</summary>' + esc(st.tt) + '</details></div>';
      return head + '<div class="lbl">' + (i === 0 ? 'Your memories' : 'Rival memories') + ' (' + p.bonded.length + '/' + slots + ')</div><div class="row memrow">' + mem + '</div>';
    },
    render: function () {
      var g = this.g, s = g.s, me = s.p[0], rv = s.p[1], self = this, h = '';
      var myTurn = !s.over && s.active === 0 && s.phase === 'act' && !this.q, legal = myTurn ? g.legal() : [];
      function has(a, k) { return legal.some(function (x) { return x[0] === a && (k === undefined || x[1] === k); }); }
      h += '<div class="ctl"><label>Your Kimuro <select name="you">' + opts('you', AD.order.map(function (f) { return [f, AD.fams[f].name]; }), this.you) + '</select></label>' +
        '<label>Rival <select name="rival">' + opts('rival', [['random', 'Random']].concat(AD.order.map(function (f) { return [f, AD.fams[f].name]; })), this.rival) + '</select></label>' +
        '<button type="button" class="btn" data-new>New game</button></div>';
      h += '<div class="side rival">' + this.side(1);
      var reveal = aTrait(me) === 'whistle';
      h += '<div class="lbl">Rival hand' + (reveal ? ' (Whistle Code: revealed to you)' : '') + '</div><div class="row hand small">' +
        (reveal ? rv.hand.map(function (c) { return techCard(c, ' sm'); }).join('') : rv.hand.map(function () { return '<span class="back"></span>'; }).join('')) + '</div></div>';
      /* middle: status, question, buttons */
      var st = '';
      if (s.over) st = endBanner(s.winner, s.endedBy === 'resolve' ? (s.winner === 0 ? 'The rival partner lost its last Resolve.' : 'Your partner lost its last Resolve.') : 'Round 14 is over: more Resolve wins.');
      else if (this.q) st = this.question();
      else if (this.pay) st = '<p class="ask">Pay ' + this.pay.need + ': tap ' + this.pay.need + ' upright memor' + (this.pay.need > 1 ? 'ies' : 'y') + ' to turn sideways. Chosen: ' + this.pay.sel.length + '</p>' +
        btn('Pay and play', { pay: 1 }, 'go', this.pay.sel.length !== this.pay.need) + btn('Cancel', { cancel: 1 });
      else if (this.swap !== undefined && this.swap !== null) st = '<p class="ask">Your bond row is full. Release which memory to make room?</p>' +
        me.bonded.map(function (b, j) { return btn('Release ' + esc(AC(b[0]).name), { a: 'swap', k: self.swap, j: j }); }).join('') + btn('Cancel', { cancel: 1 });
      else if (myTurn) {
        st = '<p class="ask"><b>Your turn.</b> Actions left: ' + me.actions + '. Glowing cards can be used.</p>' +
          btn('Strike (deal ' + g.strikePower(0, 0) + ')', { a: 'strike' }, 'go', !has('strike')) +
          (has('evolve') ? btn('Evolve into ' + esc(AD.stages[me.fam + ':' + (me.stage + 1)].name), { a: 'evolve' }, 'evo') : '') +
          btn('End turn', { end: 1 });
        var sp = legal.filter(function (x) { return x[0] === 'play_spent'; });
        if (sp.length) st += '<p class="ask">Still Digesting: play from your spent pile (+1 cost):</p>' + sp.map(function (x) { return btn(esc(AC(me.spent[x[1]]).name) + ' (cost ' + (AC(me.spent[x[1]]).cost + 1) + ')', { a: 'play_spent', k: x[1] }); }).join('');
      } else st = '<p class="ask">' + (s.active === 1 ? 'The rival is playing...' : '...') + '</p>';
      h += '<div class="mid" aria-live="polite">' + st + '</div>';
      h += '<div class="side you">' + this.side(0) + '<div class="lbl">Your hand</div><div class="row hand">';
      me.hand.forEach(function (cid, k) {
        var pl = legal.some(function (x) { return x[0] === 'play' && me.hand[x[1]] === cid; }), bd = legal.some(function (x) { return x[0] === 'bond' && me.hand[x[1]] === cid; }),
          sw = legal.some(function (x) { return x[0] === 'swap' && me.hand[x[1]] === cid; });
        h += '<div class="hc">' + techCard(cid, (pl || bd || sw) && !self.pay ? ' can' : '') + '<div class="hb">' +
          (myTurn && !self.pay ? btn('Play', { a: 'play', k: k }, 'go', !pl) + btn('Bond', sw ? { a: 'swapask', k: k } : { a: 'bond', k: k }, '', !(bd || sw)) : '') + '</div></div>';
      });
      h += '</div></div><div class="logw"><div class="lbl">What happened</div><ol class="log">' + logHtml(s.log) + '</ol></div>';
      this.root.innerHTML = this.vis ? h.replace(/ loading="lazy"/g, '') : h;   /* lazy until the demo is on screen, then no flicker on redraw */
      var lg = this.root.querySelector('.log'); if (lg) lg.scrollTop = lg.scrollHeight;
    },
    question: function () {
      var q = this.q.q, h = '', seen = {};
      if (q.t === 'react') {
        h = '<p class="ask"><b>React?</b> The rival ' + (q.kind === 'strike' ? 'STRIKES you for ' : 'uses a technique for ') + q.amount + ' strain. You may use ONE React this turn.</p>';
        h += q.opts.map(function (k, n) { var c = AC(q.cids[n]); return btn('Use ' + esc(c.name) + ': ' + esc(c.btxt.replace('REACT: ', '')), { q: k }, 'go'); }).join('') + btn('No React', { q: null });
      } else if (q.t === 'exhaust') {
        h = '<p class="ask">Choose a rival memory to turn sideways.</p>' + q.opts.map(function (k, n) { return btn(esc(AC(q.cids[n]).name), { q: k }); }).join('');
      } else if (q.t === 'discard') {
        h = '<p class="ask">' + (q.why === 'loot' ? 'Choose a card to put on the bottom of your deck.' : 'You have more than 7 cards. Choose one to discard.') + '</p>' +
          q.cards.map(function (c, k) { if (seen[c]) return ''; seen[c] = 1; return btn(esc(AC(c).name), { q: k }); }).join('');
      } else if (q.t === 'sunward') {
        h = '<p class="ask">Sunward: turn one memory sideways to remove 1 strain?</p>' + q.opts.map(function (k, n) { return btn('Use ' + esc(AC(q.cids[n]).name), { q: k }, 'go'); }).join('') + btn('No', { q: null });
      } else if (q.t === 'spent') {
        h = '<p class="ask">Choose a card from your spent pile to take back to your hand.</p>' + q.cards.map(function (c, k) { if (seen[c]) return ''; seen[c] = 1; return btn(esc(AC(c).name), { q: k }); }).join('');
      }
      return h;
    }
  };

  /* ================================================================ WILDLANDS demo */
  var DECKS = ['storm_raiders', 'grove_tide', 'ember_wind', 'tide_and_bone'];
  function WildUI(root) {
    this.root = root; this.token = 0; this.you = 'storm_raiders'; this.rival = 'grove_tide'; this.sel = null;
    var self = this;
    root.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || !root.contains(b)) return; self.vis = true;
      if (b.hasAttribute('data-new')) return self.start();
      if (b.hasAttribute('data-sel')) { var v = b.getAttribute('data-sel'); self.sel = self.sel === v ? null : v; return self.render(); }
      if (b.hasAttribute('data-do')) self.click(JSON.parse(b.getAttribute('data-do')));
    });
    root.addEventListener('change', function (e) { if (e.target.name === 'you') self.you = e.target.value; if (e.target.name === 'rival') self.rival = e.target.value; });
    watch(this);
    this.start();
  }
  WildUI.prototype = {
    start: function () {
      this.token++;
      var seed = (Math.random() * 2147483647) | 0, first = Math.random() < 0.5 ? 0 : 1;
      this.g = new GameB(initB(this.you, this.rival, seed, first), [HUMAN_B, bGreedy()]);
      this.g.s.phase = 'setup'; this.given = []; this.q = null; this.sel = null;
      this.g.say({ h: 'New match: ' + BD.decks[this.you].name + ' (you) vs ' + BD.decks[this.rival].name + '. The Heart is ' + this.g.ln(1) + '. ' + (first === 0 ? 'You won the coin flip.' : 'The rival won the coin flip.') });
      this.flow();
    },
    step: function (fn) { if (tryStep(this, fn)) this.flow(); else this.render(); },
    flow: function () {
      var self = this, g = this.g, s = g.s;
      this.render();
      if (s.over || this.q) return;
      if (s.phase === 'setup') return this.step(function () { g.setup(); g.s.phase = 'rstart'; });
      if (s.phase === 'rstart') return later(this, function () { self.step(function () { g.startRound(); g.s.phase = 'turns'; }); }, 400);
      if (s.passed[0] && s.passed[1]) return later(this, function () { self.step(function () { g.endRound(); g.s.phase = 'rstart'; }); }, 700);
      var p = g.actor();
      if (p === 1) return later(this, function () { self.step(function () { var q = g.actor(); g.act(q, g.ctl[q].choose(g, q, g.legal(q))); }); }, 850);
      this.render();
    },
    click: function (d) {
      var g = this.g;
      if (d.q !== undefined) return answer(this, d.q, function (ui) { ui.flow(); });
      if (d.a) { this.sel = null; this.step(function () { g.act(0, d.a); }); }
    },
    desc: function (a) {
      var g = this.g, s = g.s, C = function (u) { return g.cc(s.cr[u]).name; }, L = function (l) { return g.ln(l); };
      switch (a[0]) {
        case 'pass': return 'Pass (done for this round)';
        case 'deploy': return 'Deploy at ' + L(a[2]) + ' (1 Energy)';
        case 'evolve': var c = s.cr[a[1]]; return 'Evolve into ' + BD.creatures[c.fam + '_' + (c.stage + 1)].name + ' (' + g.evolveCost(c) + ' Energy)';
        case 'move': return 'Move to ' + L(a[2]);
        case 'clash': var b = g.clashBase(s.cr[a[1]], s.cr[a[2]]); return 'Attack ' + C(a[2]) + ' (Might ' + b[0] + ' vs ' + b[1] + ')';
        case 'leap': return 'Lightning Leap to ' + L(a[2]) + ', attack ' + C(a[3]);
        case 'ripple': return 'Ripple: ' + C(a[2]) + ' becomes Spent';
        case 'splash': return 'Splash Pounce: ' + C(a[2]) + ' at ' + L(s.cr[a[2]].loc);
        case 'leaf': return 'Leaf Dance: bring back ' + C(a[2]);
        case 'bury': return 'Bury ' + bcard(a[2]).name + ' here as a trap';
        case 'tactic':
          var t = BD.tactics[a[1]], x = a.slice(2), pre = t.name + ' (' + t.cost + ' Energy): ';
          switch (a[1]) {
            case 'static_rush': return pre + 'ready ' + C(x[0]);
            case 'daring_dash': case 'tailwind': case 'night_prowl': return pre + C(x[0]) + ' to ' + L(x[1]);
            case 'warm_gathering': return pre + 'move ' + x.map(C).join(' and ') + ' toward Magmox';
            case 'blue_embers': return pre + C(x[0]) + ' becomes Spent';
            case 'shiny_lure': return pre + 'push ' + C(x[0]) + ' to ' + L(x[1]);
            case 'tide_pull': return pre + 'pull ' + C(x[0]) + ' to ' + L(x[1]);
            case 'regrowth': return pre + 'bring back ' + C(x[0]);
            case 'morning_dew': return pre + 'draw a card';
            case 'undertow': return pre + 'rival loses 1 Energy';
            case 'sunset_check': return pre + 'look at your top 2 cards';
          }
      }
      return a.join(' ');
    },
    subject: function (a) {   // which thing on screen an action belongs to
      if (a[0] === 'deploy' || a[0] === 'tactic') return 'h:' + a[1];
      if (a[0] === 'pass') return null;
      return 'c:' + a[1];
    },
    token_: function (c, can) {
      var g = this.g, cc = g.cc(c), m = g.might(c), key = 'c:' + c.uid;
      return '<button type="button" class="kt' + (c.owner === 0 ? ' own' : ' foe') + (c.ready ? '' : ' spent') + (can ? ' can' : '') + (this.sel === key ? ' sel' : '') + '" style="--fc:' + FC[c.fam] + '"' + (c.owner === 0 ? ' data-sel="' + key + '"' : ' tabindex="-1"') + '>' +
        pic(cc.art, 'kt-img') + '<b>' + esc(cc.name) + '</b><span class="kt-m" title="Might">' + m + '</span><small>' + (c.ready ? 'Ready' : 'Spent') + ' · St ' + c.stage + '</small></button>';
    },
    render: function () {
      var g = this.g, s = g.s, self = this, h = '', P0 = s.P[0], P1 = s.P[1];
      var myTurn = !s.over && !this.q && s.phase === 'turns' && !(s.passed[0] && s.passed[1]) && s.cur === 0 && !s.passed[0];
      var legal = myTurn ? g.legal(0) : [], subj = {};
      legal.forEach(function (a) { var k = self.subject(a); if (k) (subj[k] = subj[k] || []).push(a); });
      h += '<div class="ctl"><label>Your deck <select name="you">' + opts('you', DECKS.map(function (d) { return [d, BD.decks[d].name]; }), this.you) + '</select></label>' +
        '<label>Rival deck <select name="rival">' + opts('rival', DECKS.map(function (d) { return [d, BD.decks[d].name]; }), this.rival) + '</select></label><button type="button" class="btn" data-new>New game</button></div>';
      h += '<div class="score"><span>Round <b>' + Math.max(1, s.round) + '</b>/' + BR.max_rounds + '</span><span>Renown: you <b>' + P0.renown + '</b> · rival <b>' + P1.renown + '</b></span>' +
        '<span>Energy: you <b>' + P0.energy + '</b> · rival <b>' + P1.energy + '</b></span><span>Rival hand ' + P1.hand.length + ' · deck ' + P1.deck.length + '</span></div>';
      h += '<div class="board">';
      for (var loc = 0; loc < 3; loc++) {
        var l = g.L(loc), hv = s.round ? g.landValue(loc) : l.renown, tag = loc === 0 ? 'Your Trailhead' : loc === 2 ? 'Rival Trailhead' : 'The Heart';
        var traps = (s.traps['0,' + loc] !== undefined ? '<span class="trap">your trap</span>' : '') + (s.traps['1,' + loc] !== undefined ? '<span class="trap foe">rival trap</span>' : '');
        h += '<div class="land' + (loc === 1 ? ' heart' : '') + '"><div class="lh">' + pic(['lands/' + l.id + '.webp', .5, .5], 'land-img') + '<div class="lt"><small>' + tag + '</small><b>' + esc(l.name) + '</b><span>Renown ' + hv +
          (l.calls.length ? ' · Home of ' + esc(BD.famnames[l.calls[0]]) : '') + '</span>' + (l.rule_id !== 'none' ? '<em title="' + esc(l.text) + '">' + esc(l.rule_name) + '</em>' : '') + '</div></div>' +
          '<div class="zone foe">' + g.inplay(1, loc).map(function (c) { return self.token_(c, false); }).join('') + '</div>' +
          '<div class="cnt">count <b>' + g.presence(1, loc) + '</b> rival · <b>' + g.presence(0, loc) + '</b> you' + traps + '</div>' +
          '<div class="zone own">' + g.inplay(0, loc).map(function (c) { return self.token_(c, !!subj['c:' + c.uid]); }).join('') + '</div></div>';
      }
      h += '</div>';
      var den = function (p) { var d = g.den(p); return d.length ? d.map(function (c) { return esc(g.cc(c).name) + ' (back in ' + c.rest + ')'; }).join(', ') : 'empty'; };
      var bl = BD.decks[P0.deckId].fams.map(function (f) { var u = P0.bond[f]; return esc(BD.famnames[f]) + ': ' + (u === undefined ? 'not chosen yet' : 'bond = ' + esc(g.cc(s.cr[u]).name)); }).join(' · ');
      h += '<div class="dens"><span><b>Your Den:</b> ' + den(0) + '</span><span><b>Rival Den:</b> ' + den(1) + '</span><span><b>Your Bond Line:</b> ' + bl + '</span></div>';
      var st = '';
      if (s.over) st = endBanner(s.winner, s.endReason === 'goal' ? 'Reached 12 Renown with more than the other side.' : s.endReason === 'draw' ? 'Same Renown and same lands held.' : 'Round 5 is over: more Renown wins.');
      else if (this.q) st = this.question();
      else if (myTurn) {
        st = '<p class="ask"><b>Your turn.</b> Tap a glowing Kimuro or card to see what it can do.</p>';
        if (this.sel && subj[this.sel]) st += '<div class="acts">' + subj[this.sel].map(function (a) { return btn(esc(self.desc(a)), { a: a }, 'go'); }).join('') + '</div>';
        st += btn('Pass', { a: ['pass'] }, 'pass');
      } else if (s.phase === 'turns' && s.passed[0] && !s.passed[1]) st = '<p class="ask">You passed. The rival keeps going until it passes...</p>';
      else st = '<p class="ask">' + (s.cur === 1 && s.phase === 'turns' ? 'The rival is playing...' : '...') + '</p>';
      h += '<div class="mid" aria-live="polite">' + st + '</div>';
      h += '<div class="lbl">Your hand (' + P0.hand.length + ') · deck ' + P0.deck.length + ' · discard ' + P0.discard.length + '</div><div class="row hand">' +
        uniq(P0.hand).map(function (cid) { var key = 'h:' + cid, n = count(P0.hand, cid); return '<button type="button" class="hcb' + (self.sel === key ? ' sel' : '') + '" data-sel="' + key + '">' + bAny(cid, subj[key] ? ' can' : '') + (n > 1 ? '<span class="xn">x' + n + '</span>' : '') + '</button>'; }).join('') + '</div>';
      h += '<div class="logw"><div class="lbl">What happened</div><ol class="log">' + logHtml(s.log) + '</ol></div>';
      this.root.innerHTML = this.vis ? h.replace(/ loading="lazy"/g, '') : h;   /* lazy until the demo is on screen, then no flicker on redraw */
      var lg = this.root.querySelector('.log'); if (lg) lg.scrollTop = lg.scrollHeight;
    },
    question: function () {
      var q = this.q.q, g = this.g, s = g.s, h = '';
      if (q.t === 'vanguard') {
        h = '<p class="ask"><b>Vanguard.</b> Pick two stage-1 Kimuro: one starts in the Heart (' + esc(g.ln(1)) + '), one at home (' + esc(g.ln(0)) + ').</p>';
        h += q.opts.map(function (o, k) { return btn('Heart: ' + esc(BD.creatures[o[0]].name) + ' · Home: ' + esc(BD.creatures[o[1]].name), { q: o }, 'go'); }).join('');
      } else if (q.t === 'commit') {
        h = '<p class="ask"><b>Clash at ' + esc(q.land) + '!</b> Your ' + esc(q.mine) + ' (Might ' + q.mm + ') ' + (q.attacking ? 'attacks' : 'is attacked by') + ' the rival&#39;s ' + esc(q.foe) + ' (Might ' + q.fm + '). ' +
          'Add one card face down for a Boost? The rival chooses at the same time.</p>';
        h += q.hand.map(function (c) { return btn(esc(bcard(c).name) + ' (+' + g.boostOf(c) + ')', { q: c }, 'go'); }).join('') + btn('No card', { q: null });
      } else if (q.t === 'pick') {
        h = '<p class="ask">Sunset Check: keep one card. The other goes to the bottom of your deck.</p>' + q.cards.map(function (c) { return btn(esc(bcard(c).name), { q: c }, 'go'); }).join('');
      } else if (q.t === 'return') {
        h = '<p class="ask">Your ' + esc(q.name) + ' comes back. Where?</p>' + q.opts.map(function (l, n) { return btn(esc(q.lands[n]), { q: l }, 'go'); }).join('');
      }
      return h;
    }
  };

  var d = document.getElementById('duel-game'); if (d) new DuelUI(d);
  var w = document.getElementById('wild-game'); if (w) new WildUI(w);
})();

})();
