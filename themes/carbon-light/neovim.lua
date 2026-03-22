return {
    {
        "folke/tokyonight.nvim",
        opts = {
            style = "day",
            on_colors = function(colors)
                colors.bg = "#F4F4F4"
                colors.fg = "#161616"
                colors.comment = "#535253"
                colors.cyan = "#0072C3"
                colors.blue = "#0043CE"
                colors.magenta = "#8A3FFC"
                colors.purple = "#8247D5"
                colors.red = "#DA1E28"
                colors.orange = "#CC1531"
                colors.yellow = "#8A6700"
                colors.green = "#198038"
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
