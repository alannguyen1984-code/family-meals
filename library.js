(function(g){
// name|type|prep|cook|weekend|ingredients|method|Wikipedia title if different
const R=`Thịt kho trứng|man|15|60||pork belly, eggs, coconut water, fish sauce|Caramelise, add pork and coconut water, simmer with boiled eggs.|Thịt kho tàu
Cá kho tộ|man|15|40||catfish, fish sauce, sugar, pepper|Marinate briefly, braise in a clay pot until sticky.|
Gà kho gừng|man|15|30||chicken, ginger, fish sauce|Brown chicken with ginger, braise.|
Sườn xào chua ngọt|man|15|30||pork ribs, tomato, vinegar, sugar|Fry ribs, toss in sweet and sour sauce.|Sườn xào chua ngọt
Thịt heo quay|man|30|60|1|pork belly, five spice, salt|Dry the skin, roast until crisp.|Thịt quay
Đậu hũ sốt cà chua|man|10|20||tofu, tomato, spring onion|Fry tofu, simmer in tomato sauce.|Đậu phụ
Tôm rim|man|10|15||prawns, fish sauce, sugar, garlic|Cook prawns in the sauce until glazed.|
Bò lúc lắc|man|20|10||beef, capsicum, onion, oyster sauce|Sear marinated cubes on high heat.|
Chả giò|man|45|20|1|rice paper, pork, prawn, taro, mushroom|Roll the filling and deep fry.|Nem rán
Cá chiên nước mắm|man|10|20||fish, fish sauce, garlic, chilli|Fry fish, top with sweet fish sauce.|
Canh chua cá|canh|20|20||fish, tamarind, pineapple, tomato, bean sprouts|Make sour broth, add fish then vegetables.|Canh chua
Canh khổ qua nhồi thịt|canh|20|40||bitter melon, pork mince|Stuff the melon and simmer.|Canh khổ qua
Canh bí đỏ thịt bằm|canh|10|20||pumpkin, pork mince|Fry mince, add water and pumpkin.|Bí đỏ
Canh rau ngót thịt bằm|canh|10|10||sweet leaf, pork mince|Boil mince, add crushed leaves.|Rau ngót
Canh bầu nấu tôm|canh|10|15||bottle gourd, prawns|Sauté prawns, add water and gourd.|Bầu
Canh mồng tơi|canh|10|10||Malabar spinach, dried shrimp|Boil shrimp, add greens.|Mồng tơi
Rau muống xào tỏi|rau|10|5||water spinach, garlic|Stir fry on high heat.|Rau muống
Cải thìa xào nấm|rau|10|8||bok choy, mushrooms, garlic|Stir fry mushrooms, add bok choy.|Cải thìa
Đậu que xào|rau|10|10||green beans, garlic|Stir fry with a splash of water.|Đậu cô ve
Rau luộc chấm kho quẹt|rau|15|20||mixed vegetables, pork, fish sauce|Boil vegetables, serve with the dip.|Kho quẹt
Dưa leo trộn|rau|10|0||cucumber, lime, sugar|Slice and toss.|Dưa chuột
Gỏi bắp cải|rau|20|0||cabbage, carrot, herbs, lime|Shred and dress.|Nộm
Phở bò|one|45|240|1|beef bones, brisket, rice noodles, spices|Simmer broth, pour over noodles and beef.|Phở
Bún bò Huế|one|45|180|1|beef, pork hock, lemongrass, noodles|Simmer lemongrass broth, serve over noodles.|
Bún riêu|one|40|60|1|crab paste, tomato, tofu, noodles|Make crab broth and ladle over noodles.|
Bún chả|one|30|30|1|pork, noodles, herbs, fish sauce|Grill pork, serve with dipping sauce.|
Hủ tiếu|one|30|120|1|pork bones, prawns, noodles|Simmer broth, assemble bowls.|
Bánh xèo|one|40|40|1|rice flour, coconut milk, prawns, pork, sprouts|Fry thin crisp pancakes.|
Cơm tấm sườn|one|20|30||broken rice, pork chops, fish sauce|Grill marinated chops, serve on rice.|Cơm tấm
Cơm chiên|one|10|10||cooked rice, eggs, Chinese sausage|Fry everything on high heat.|Cơm rang`;
const library=R.split('\n').map(l=>{const [name,type,prep,cook,w,ingredients,steps,wiki]=l.split('|');return {name,type,prep:+prep,cook:+cook,weekend:!!w,ahead:'',ingredients,steps,wiki:wiki||name,likes:0}});
if(typeof module!=='undefined')module.exports=library;else g.LIBRARY=library;
})(this);
