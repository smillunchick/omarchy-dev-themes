return {
    {
        "folke/tokyonight.nvim",
        opts = {
            style = "storm",
            on_colors = function(colors)
                colors.bg = "#1C1E26"
                colors.fg = "#D5D8DA"
                colors.comment = "#A2A6CC"
                colors.cyan = "#59E3E3"
                colors.blue = "#26BBD9"
                colors.magenta = "#EE64AC"
                colors.purple = "#F77BBB"
                colors.red = "#E95678"
                colors.orange = "#FAB795"
                colors.yellow = "#FFCBAE"
                colors.green = "#29D398"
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
