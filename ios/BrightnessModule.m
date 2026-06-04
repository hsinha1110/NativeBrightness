//
//  BrightnessModule.m
//  NativeBrightness
//
//  Created by macmini on 04/06/26.
//

#import <React/RCTBridgeModule.h>

@interface RCT_EXTERN_MODULE(BrightnessModule, NSObject)

RCT_EXTERN_METHOD(
  setBrightness:(nonnull NSNumber *)value
)

@end
