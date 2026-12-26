import CoreImage
import Foundation
// Usage: swift qr.swift <text> <out.svg> ; writes a crisp vector QR (error correction Q, 4-module quiet zone)
let a = CommandLine.arguments
let f = CIFilter(name: "CIQRCodeGenerator")!
f.setValue(a[1].data(using: .utf8), forKey: "inputMessage")
f.setValue("Q", forKey: "inputCorrectionLevel")
let img = f.outputImage!
let ctx = CIContext()
let w = Int(img.extent.width), h = Int(img.extent.height)
var px = [UInt8](repeating: 0, count: w * h * 4)
ctx.render(img, toBitmap: &px, rowBytes: w * 4, bounds: img.extent, format: .RGBA8, colorSpace: CGColorSpaceCreateDeviceRGB())
// CoreImage already adds a 1-module margin; strip it and add a 4-module quiet zone
let q = 4
var path = ""
for y in 1..<(h - 1) { for x in 1..<(w - 1) where px[(y * w + x) * 4] < 128 { path += "M\(x - 1 + q) \(y - 1 + q)h1v1h-1z" } }
let n = w - 2 + 2 * q
let svg = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 \(n) \(n)\" shape-rendering=\"crispEdges\"><title>\(a[1])</title><rect width=\"\(n)\" height=\"\(n)\" fill=\"#fff\"/><path fill=\"#120c0e\" d=\"\(path)\"/></svg>\n"
try! svg.write(toFile: a[2], atomically: true, encoding: .utf8)
print(a[2], "modules:", w - 2)
