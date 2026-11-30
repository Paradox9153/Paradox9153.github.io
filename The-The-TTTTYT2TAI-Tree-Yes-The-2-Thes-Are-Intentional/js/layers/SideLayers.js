addLayer("Test", {
    name: "TestandControls", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "???", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 0, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: true,
		points: new Decimal(2),
        testtemp: ""
    }},
    color: "#ffaa55",
    rcolor:"#ff0000",
    gcolor:"#00aa00",
    bcolor:"#000055",
    requires: new Decimal(10), // Can be a function that takes requirement increases into account
    type:"none",
    resource:"H",
    row: "side", // Row the layer is in on the tree (0 is the first row)
    layerShown(){return false},
    upgrades: {
        11: {
        title: "glow test",
        description: "",
        tooltip(){if (options.showAdvancedTooltips) return("gwah")},
        cost: new Decimal(0),
    },
    12: {
        title: "chromatic aberation test test",
        description: "",
        tooltip(){if (options.showAdvancedTooltips) return("gwah")},
        cost: new Decimal(0),
    },
    },
    clickables: {
        11: {
            display() {return `Click to test createBadGrid<br><br> ${player[this.layer].testtemp}`},
            effect() {
                return 0
            },
            canClick() {return true},
            onClick() {
                player[this.layer].testtemp = createBadGrid(5,5,"tree",["1_3","2_2"])
            },
        },
        12: {
            display() {return `Click to reset tag and test`},
            effect() {
                return 0
            },
            canClick() {return true},
            onClick() {
                layerDataReset("tag"),
                layerDataReset("Test")
            },
        },
    },
    bars: {
        H: {
            fillStyle: {'background-color' : "#FFFFFF"},
            baseStyle: {'background-color' : "#000000ff"},
            textStyle: {'color': '#04e050'},
            borderStyle() {return {'border-radius': "0px"}},
            direction: RIGHT,
            width: 500,
            height: 200,
            progress() {
                return (player.points.log10().div(10))
            },
            display() {
                return format(player.points) + " / 1e10 points"
            },
            unlocked: true,

        },
    },

    shouldNotify:false,
    glowColor: "cyan",

    tabFormat: {
        "Test": {
            content:[
            "blank","clickables","blank",
            ["bar","H"],"blank",
            ["row",[["upgrade","12",{'width': '200px', 'height': '200px','font-size':'14px','mix-blend-mode':'plus-lighter','background-color':'#ff0000'}],["upgrade","12",{'width': '200px', 'height': '200px','font-size':'14px','mix-blend-mode':'plus-lighter','margin-left':'-197px','background-color':'#00aa00'}],["upgrade","12",{'width': '200px', 'height': '200px','font-size':'14px','mix-blend-mode':'plus-lighter','margin-left':'-197px','background-color':'#000055'}]]],
            
            ]
        },
        "glowtest":{
            content:[
                ["row",["upgrades",["chromaicaberationupgrade","12"]]],
                ["display-text",
                function() {return `${(layers["Test"].shouldNotify===undefined)} ⚄ units`}
                ],"blank","blank",
                ["chromaicaberationupgrade","12"]
            ],
            unlocked(){return true},
            shouldNotify(){return true},
            glowColor: "lime"
        }
    },
})