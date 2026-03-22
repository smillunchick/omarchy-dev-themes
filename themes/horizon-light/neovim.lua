return {
    {
        "folke/tokyonight.nvim",
        opts = {
            style = "day",
            on_colors = function(colors)
                colors.bg = "#FDF0ED"
                colors.fg = "#3B2F2C"
                colors.comment = "#5F4E4A"
                colors.cyan = "#007C7D"
                colors.blue = "#007991"
                colors.magenta = "#BD3D86"
                colors.purple = "#AF2A7F"
                colors.red = "#C43060"
                colors.orange = "#A05F2F"
                colors.yellow = "#93511F"
                colors.green = "#007F57"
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
