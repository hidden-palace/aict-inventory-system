const widths = {
  "0": "111331311",
  "1": "311311113",
  "2": "113311113",
  "3": "313311111",
  "4": "111331113",
  "5": "311331111",
  "6": "113331111",
  "7": "111311313",
  "8": "311311311",
  "9": "113311311",
  "*": "131131311"
};

function drawBarcode(sku) {
  const svg = document.getElementById("bars");
  svg.replaceChildren();
  let x = 12;
  for (const character of "*" + sku + "*") {
    const pattern = widths[character];
    for (let i = 0; i < pattern.length; i++) {
      const width = Number(pattern[i]);
      if (i % 2 === 0) {
        const bar = document.createElementNS("http://www.w3.org/2000/svg", "rect");
        bar.setAttribute("x", x);
        bar.setAttribute("width", width);
        bar.setAttribute("height", 36);
        svg.append(bar);
      }
      x += width;
    }
    x++;
  }
  svg.setAttribute("viewBox", "0 0 " + (x + 12) + " 36");
}
