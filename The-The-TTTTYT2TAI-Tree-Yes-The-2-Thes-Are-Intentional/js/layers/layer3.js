addLayer("qu", {
    name: "quartz", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "Q", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 0, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: false,
		points: new Decimal(0),
        best: new Decimal(0),
    }},
    color: "#b4bbbe",
    requires: new Decimal(5), // Can be a function that takes requirement increases into account
    resource: "Quartz", // Name of prestige currency
    baseResource: "P2", // Name of resource prestige is based on
    baseAmount() {return player["q"].points}, // Get the current amount of baseResource
    branches: ["q"],
    type: "normal", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    exponent: 0.75, // Prestige currency exponent
    gainMult() { // Calculate the multiplier for main currency from bonuses
        mult = new Decimal(1)
        return mult
    },
    gainExp() { // Calculate the exponent on main currency from bonuses
        exp = new Decimal(1)
        return exp
    },
    row: 2, // Row the layer is in on the tree (0 is the first row)
    hotkeys: [
        //{key: "p", description: "P: Reset for prestige points", onPress(){if (canReset(this.layer)) doReset(this.layer)}},
    ],
    layerShown(){return (player["q"].unlocked == true || player["qu"].unlocked == true)},
    passiveGeneration() {

    },

    upgrades: {
    11: {
        title: "A Little Faster",
        description: "Best Quartz boosts points",
        tooltip(){if (options.showAdvancedTooltips) return("x(Quartz+1)^2 points")},
        cost: new Decimal(1),
        effect() {
        return player["qu"].best.add(1).pow(2)
        },
        effectDisplay() { return "x"+format(upgradeEffect(this.layer, this.id)) },
    },
    12: {
        title: "P4",
        description: "<b>Another Begining</b> and <b>Backwards Help</b> are doubled",
        tooltip(){if (options.showAdvancedTooltips) return("")},
        cost: new Decimal(2),
        effect() {
        return (2)
        },
        effectDisplay() { return "x"+format(upgradeEffect(this.layer, this.id)) },
    },
    13: {
        title: "P2 was Q reference",
        description: "Quartz boosts P2",
        tooltip(){if (options.showAdvancedTooltips) return("xQuartz^1/4+1 P2")},
        cost: new Decimal(4),
        effect() {
        return player["qu"].points.root(4).add(1)
        },
        effectDisplay() { return "x"+format(upgradeEffect(this.layer, this.id)) },
    },
    14: {
        title: "Quartz Dice",
        description: "Quartz boosts ⚄ units",
        tooltip(){if (options.showAdvancedTooltips) return("xlog(Quartz+1)+1 ⚄ units")},
        unlocked(){return (player["ran"].unlocked == true)},
        cost: new Decimal(20),
        effect() {
        return player["qu"].points.add(1).log10().add(1)
        },
        effectDisplay() { return "x"+format(upgradeEffect(this.layer, this.id)) },
    },
    },
    milestones: {
        
    },
    tabFormat: {
        "Main": {
            content:[
            "main-display","prestige-button","blank","resource-display","blank","h-line","blank",
            //["row",[["upgrade","11"],["upgrade","12"]]],
            //["row",[["upgrade","21"],["upgrade","22"]]],
            //["row",[["bar","LTide"],["upgrade","31"],["upgrade","32"],["bar","HTide"]]],
            "upgrades",
            "blank",
            ]
        },
    },
   
})