package ai.kai.android.ui

import androidx.compose.runtime.Composable
import ai.kai.android.MainViewModel
import ai.kai.android.ui.chat.ChatSheetContent

@Composable
fun ChatSheet(viewModel: MainViewModel) {
  ChatSheetContent(viewModel = viewModel)
}
