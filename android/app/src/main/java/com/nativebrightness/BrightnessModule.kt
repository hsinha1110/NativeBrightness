package com.nativebrightness

import android.util.Log
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod

class BrightnessModule(
    reactContext: ReactApplicationContext
) : ReactContextBaseJavaModule(reactContext) {

    override fun getName(): String {
        return "BrightnessModule"
    }

    @ReactMethod
    fun setBrightness(value: Double, promise: Promise) {

        Log.d("BRIGHTNESS", "Received: $value")

        val activity = reactApplicationContext.currentActivity

        if (activity == null) {
            promise.reject("ERROR", "Activity is null")
            return
        }

        activity.runOnUiThread {
            val params = activity.window.attributes
            params.screenBrightness = value.toFloat()
            activity.window.attributes = params

            promise.resolve("Brightness Changed")
        }
    }
}