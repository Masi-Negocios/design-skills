// mascara.swift — recorta a pessoa de cada quadro com o Vision da Apple.
//
// Sai um PNG em tons de cinza por quadro (branco = pessoa). É o que deixa
// o texto passar ATRÁS de quem fala e a pessoa descer recortada no split.
// Roda local, no Neural Engine, sem crédito nem chave.
//
// uso: swift bin/mascara.swift <pasta-de-jpg> <pasta-de-saida>
import Foundation
import Vision
import CoreImage
import ImageIO
import UniformTypeIdentifiers

let args = CommandLine.arguments
let entrada = URL(fileURLWithPath: args[1])
let saida = URL(fileURLWithPath: args[2])
try? FileManager.default.createDirectory(at: saida, withIntermediateDirectories: true)

let arquivos = try FileManager.default.contentsOfDirectory(atPath: entrada.path)
  .filter { $0.hasSuffix(".jpg") }.sorted()
let ctx = CIContext()
let req = VNGeneratePersonSegmentationRequest()
req.qualityLevel = .accurate
req.outputPixelFormat = kCVPixelFormatType_OneComponent8

var feitos = 0
for nome in arquivos {
  let url = entrada.appendingPathComponent(nome)
  guard let src = CGImageSourceCreateWithURL(url as CFURL, nil),
        let img = CGImageSourceCreateImageAtIndex(src, 0, nil) else { continue }
  let h = VNImageRequestHandler(cgImage: img, options: [:])
  try h.perform([req])
  guard let buf = req.results?.first?.pixelBuffer else { continue }
  var m = CIImage(cvPixelBuffer: buf)
  // a máscara sai menor que o quadro: escala para 540x960 (o navegador sobe)
  let sx = 540.0 / m.extent.width, sy = 960.0 / m.extent.height
  m = m.transformed(by: CGAffineTransform(scaleX: sx, y: sy))
  let out = saida.appendingPathComponent(nome.replacingOccurrences(of: ".jpg", with: ".png"))
  try ctx.writePNGRepresentation(of: m, to: out, format: .L8,
    colorSpace: CGColorSpace(name: CGColorSpace.linearGray)!)
  feitos += 1
  if feitos % 200 == 0 { print("\(feitos)/\(arquivos.count)") }
}
print("máscaras: \(feitos)")
