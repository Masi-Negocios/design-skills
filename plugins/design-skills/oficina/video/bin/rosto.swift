// rosto.swift — caixa do rosto (Vision) a cada N quadros do cru cortado.
// Serve para duas coisas: o planejador saber onde fica o peito, e o
// verificador acusar texto em cima do rosto (boca/queixo).
//
// uso: swift bin/rosto.swift <pasta-quadros-video> <saida.json> [passo=3]
import Foundation
import Vision
import ImageIO

let a = CommandLine.arguments
let pasta = URL(fileURLWithPath: a[1])
let passo = a.count > 3 ? Int(a[3])! : 3
let nomes = try FileManager.default.contentsOfDirectory(atPath: pasta.path).filter { $0.hasSuffix(".jpg") }.sorted()
var out: [[String: Any]] = []
for (k, nome) in nomes.enumerated() where k % passo == 0 {
  guard let src = CGImageSourceCreateWithURL(pasta.appendingPathComponent(nome) as CFURL, nil),
        let img = CGImageSourceCreateImageAtIndex(src, 0, nil) else { continue }
  let req = VNDetectFaceRectanglesRequest()
  try VNImageRequestHandler(cgImage: img, options: [:]).perform([req])
  let W = Double(img.width), H = Double(img.height)
  if let f = (req.results ?? []).max(by: { $0.boundingBox.width < $1.boundingBox.width }) {
    let b = f.boundingBox   // origem embaixo à esquerda, normalizado
    // em px de 1080x1920; o Vision corta no queixo, então soma 8% de altura
    let sx = 1080 / W, sy = 1920 / H
    let x0 = b.minX * W * sx, x1 = b.maxX * W * sx
    let y0 = (1 - b.maxY) * H * sy, y1 = (1 - b.minY) * H * sy + b.height * H * sy * 0.08
    out.append(["q": k, "x0": Int(x0), "x1": Int(x1), "y0": Int(y0), "y1": Int(y1)])
  }
}
let d = try JSONSerialization.data(withJSONObject: out)
try d.write(to: URL(fileURLWithPath: a[2]))
print("rostos: \(out.count)")
