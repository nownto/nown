-- spec-div.lua: a fenced div of class "spec" becomes the small, indented block of text that would enter the law.
function Div(el)
  if el.classes:includes("spec") then
    local out = { pandoc.RawBlock("latex", "\\begin{spec}") }
    for _, b in ipairs(el.content) do table.insert(out, b) end
    table.insert(out, pandoc.RawBlock("latex", "\\end{spec}"))
    return out
  end
end
