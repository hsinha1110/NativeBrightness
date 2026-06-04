//
//  BrightnessModule.swift
//  NativeBrightness
//
//  Created by macmini on 04/06/26.
//

import Foundation
import UIKit

@objc(BrightnessModule)
class BrightnessModule: NSObject {

  @objc
  func setBrightness(_ value: NSNumber) {

    DispatchQueue.main.async {
      UIScreen.main.brightness = CGFloat(truncating: value)
      print("Brightness Value: \(value)")
    }
  }

  @objc
  static func requiresMainQueueSetup() -> Bool {
    return true
  }
}
