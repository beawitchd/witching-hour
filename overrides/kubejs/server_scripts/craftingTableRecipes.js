
ServerEvents.recipes(event => {
//MALUM

//ARTISAN
event.shaped(
  'artisan_machines:oil_maker', // arg 1: output
  [
    'AB ',
    'AC ', // arg 2: the shape (array of strings)
    '   '
  ],
  {
    A: 'minecraft:copper_block',
    B: 'malum:hallowed_gold_ingot',  //arg 3: the mapping object
    C: 'minecraft:glass'
  }
)
event.shaped(
  'artisan_machines:tapper', 
  [
    'C  ',
    'A  ', 
    'B  '
  ],
  {
    A: 'minecraft:copper_block',
    B: '#minecraft:logs',  
    C: 'minecraft:iron_ingot'
  }
)
event.shaped(
  'artisan_machines:loom', 
  [
    'CC ',
    'AA ', 
    'BB '
  ],
  {
    A: 'minecraft:string',
    B: '#minecraft:logs', 
    C: '#minecraft:planks'
  }
)

//COMPONENTS
event.shaped(
  'minecraft:furnace',
  [
    'CAC',
    'A A', 
    'CBC'
  ],
  {
    A: '#minecraft:stone_crafting_materials',
    B: 'minecraft:campfire',  
    C: '#c:bricks'
  }
)
event.shaped(
  'minecraft:crafting_table',
  [
    'AA ',
    'BB ', 
    '   '
  ],
  {
    A: '#minecraft:planks',
    B: '#minecraft:logs'
  }
)
event.shaped(
  'minecraft:composter',
  [
    'A A',
    'A A', 
    'AAA'
  ],
  {
    A: '#minecraft:planks'
  }
)
event.shaped(
  'manual_labour:workstone',
  [
    '   ',
    'AA ', 
    'BB '
  ],
  {
    A: 'nomansland:polished_stone',
    B: '#minecraft:logs'
  }
)

//BLOCKS n DECO
event.shaped(
  Item.of('subterrous:redstone_crystal_block', 1), 
  [
    'AA ',
    'AA ', 
    '   '
  ],
  {
    A: 'minecraft:redstone'
  }
)
event.shaped(
  Item.of('spicedcider:sulfur_torch', 4), 
  [
    'C  ',
    'A  ', 
    'B  '
  ],
  {
    A: 'minecraft:stick',
    B: 'minecraft:sulfur',  
    C: '#minecraft:coals'
  }
  
)
event.shaped(
  Item.of('nomansland:sconce_torch', 4), 
  [
    'C  ',
    'A  ', 
    'B  '
  ],
  {
    A: 'minecraft:stick',
    B: 'nomansland:pebbles',  
    C: '#minecraft:coals'
  }
  
)
event.shaped(
  Item.of('nomansland:sconce_torch', 1), 
  [
    '   ',
    'A  ', 
    'B  '
  ],
  {
    A: 'minecraft:torch',
    B: 'nomansland:pebbles'
  }
  
)
event.shaped(
  Item.of('nomansland:sconce_soul_torch', 4), 
  [
    'C  ',
    'A  ', 
    'DB '
  ],
  {
    A: 'minecraft:stick',
    B: 'nomansland:pebbles',  
    C: '#minecraft:coals',
    D: '#minecraft:soul_fire_base_blocks'
  }
  
)
event.shaped(
  Item.of('nomansland:sconce_soul_torch', 1), 
  [
    '   ',
    'A  ', 
    'B  '
  ],
  {
    A: 'minecraft:soul_torch',
    B: 'nomansland:pebbles'
  }
  
)

//MISC
event.shaped(
  Item.of('nomansland:explosive', 3), 
  [
    'C  ',
    'A  ', 
    'B  '
  ],
  {
    A: 'minecraft:gunpowder',
    B: '#c:sands',  
    C: 'minecraft:paper'
  }
  
)
event.shaped(
  Item.of('nomansland:explosive', 5), 
  [
    'C  ',
    'A  ', 
    'B  '
  ],
  {
    A: 'subterrous:sparkgel',
    B: '#c:sands',  
    C: 'minecraft:paper'
  }
  
)
event.shaped(
  Item.of('minecraft:tnt', 1), 
  [
    '   ',
    'A  ', 
    'B  '
  ],
  {
    A: 'minecraft:pumpkin',
    B: 'nomansland:explosive'
  }
  
)



}
)
