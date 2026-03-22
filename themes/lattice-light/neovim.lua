return {
    {
        "folke/tokyonight.nvim",
        opts = {
            style = "day",
            on_colors = function(colors)
                colors.bg = "#F8F7FF"
                colors.fg = "#2B2D42"
                colors.comment = "#8B86A5"
                colors.cyan = "#007C9C"
                colors.blue = "#3550CC"
                colors.magenta = "#5E089F"
                colors.purple = "#7B2CB8"
                colors.red = "#D61E72"
                colors.orange = "#C1126A"
                colors.yellow = "#956B00"
                colors.green = "#008171"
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
