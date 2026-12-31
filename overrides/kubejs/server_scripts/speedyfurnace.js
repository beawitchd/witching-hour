ServerEvents.recipes(e => {

e.forEachRecipe({type: 'minecraft:smelting'},
    r => {
        let input = r.originalRecipeIngredients
        let output = r.originalRecipeResult
        e.recipes.minecraft.smelting(output, input, 1, 100)
    })
e.remove({type: 'minecraft:smelting'})

e.forEachRecipe({type: 'minecraft:blasting'},
    r => {
        let input = r.originalRecipeIngredients
        let output = r.originalRecipeResult
        e.recipes.minecraft.blasting(output, input, 1, 50)
    })
e.remove({type: 'minecraft:blasting'})

e.forEachRecipe({type: 'minecraft:smoking'},
    r => {
        let input = r.originalRecipeIngredients
        let output = r.originalRecipeResult
        e.recipes.minecraft.smoking(output, input, 1, 50)
    })
e.remove({type: 'minecraft:smoking'})

e.recipes.minecraft.smelting("malum:raw_brilliance", "minecraft:experience_bottle", 1, 100)
e.recipes.minecraft.blasting("malum:raw_brilliance", "minecraft:experience_bottle", 1, 50)

})


