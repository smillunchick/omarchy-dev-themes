return {
    {
        "neanias/everforest-nvim",
        opts = {
            background = "hard",
            on_highlights = function(hl, palette)
                hl.Normal = { fg = "#3A3E2E", bg = "#F3F1E7" }
                hl.Comment = { fg = "#4B5442", italic = true }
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
