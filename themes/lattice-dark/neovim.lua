return {
    {
        "folke/tokyonight.nvim",
        opts = {
            style = "night",
            on_colors = function(colors)
                colors.bg = "#131520"
                colors.fg = "#E0DEF4"
                colors.comment = "#4A4E69"
                colors.cyan = "#4CC9F0"
                colors.blue = "#5173FF"
                colors.magenta = "#A655F3"
                colors.purple = "#B566F7"
                colors.red = "#F72585"
                colors.orange = "#FF5CAD"
                colors.yellow = "#FFC857"
                colors.green = "#72EFDD"
            end,
        },
    },
    {
        "LazyVim/LazyVim",
        opts = {
            colorscheme = "tokyonight",
        },
    },
}
