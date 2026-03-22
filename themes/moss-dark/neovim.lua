return {
    {
        "neanias/everforest-nvim",
        opts = {
            background = "hard",
            on_highlights = function(hl, palette)
                hl.Normal = { fg = "#D3C6AA", bg = "#1A1F16" }
                hl.Comment = { fg = "#9EAC98", italic = true }
            end,
        },
    },
    {
        "LazyVim/LazyVim",
        opts = {
            colorscheme = "everforest",
        },
    },
}
