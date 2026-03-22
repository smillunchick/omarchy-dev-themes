return {
    {
        "folke/tokyonight.nvim",
        opts = {
            style = "night",
            on_colors = function(colors)
                colors.bg = "#161616"
                colors.fg = "#F4F4F4"
                colors.comment = "#A1A1A1"
                colors.cyan = "#33B1FF"
                colors.blue = "#78A9FF"
                colors.magenta = "#BE95FF"
                colors.purple = "#A56EFF"
                colors.red = "#FF7EB6"
                colors.orange = "#EE5396"
                colors.yellow = "#FDDC69"
                colors.green = "#42BE65"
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
