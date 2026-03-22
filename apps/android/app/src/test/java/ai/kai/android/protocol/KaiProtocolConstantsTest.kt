package ai.kai.android.protocol

import org.junit.Assert.assertEquals
import org.junit.Test

class KaiProtocolConstantsTest {
  @Test
  fun canvasCommandsUseStableStrings() {
    assertEquals("canvas.present", KaiCanvasCommand.Present.rawValue)
    assertEquals("canvas.hide", KaiCanvasCommand.Hide.rawValue)
    assertEquals("canvas.navigate", KaiCanvasCommand.Navigate.rawValue)
    assertEquals("canvas.eval", KaiCanvasCommand.Eval.rawValue)
    assertEquals("canvas.snapshot", KaiCanvasCommand.Snapshot.rawValue)
  }

  @Test
  fun a2uiCommandsUseStableStrings() {
    assertEquals("canvas.a2ui.push", KaiCanvasA2UICommand.Push.rawValue)
    assertEquals("canvas.a2ui.pushJSONL", KaiCanvasA2UICommand.PushJSONL.rawValue)
    assertEquals("canvas.a2ui.reset", KaiCanvasA2UICommand.Reset.rawValue)
  }

  @Test
  fun capabilitiesUseStableStrings() {
    assertEquals("canvas", KaiCapability.Canvas.rawValue)
    assertEquals("camera", KaiCapability.Camera.rawValue)
    assertEquals("screen", KaiCapability.Screen.rawValue)
    assertEquals("voiceWake", KaiCapability.VoiceWake.rawValue)
  }

  @Test
  fun screenCommandsUseStableStrings() {
    assertEquals("screen.record", KaiScreenCommand.Record.rawValue)
  }
}
