package com.hassan.vangtichai

import androidx.compose.foundation.layout.*
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.lifecycle.viewmodel.compose.viewModel
import com.hassan.vangtichai.ui.ChangeTable
import com.hassan.vangtichai.ui.Keypad
import com.hassan.vangtichai.viewmodel.MainViewModel

@Composable
fun App() {
    val vm = viewModel { MainViewModel() }

    MaterialTheme {
        BoxWithConstraints(
            modifier = Modifier
                .fillMaxSize()

                // Keep content away from status bar,
                // navigation bar and display cutouts.
                .windowInsetsPadding(WindowInsets.safeDrawing)

                // Smaller outer padding = less wasted space.
                .padding(
                    horizontal = 10.dp,
                    vertical = 8.dp
                )
        ) {
            val isLandscape = maxWidth > maxHeight

            Column(
                modifier = Modifier.fillMaxSize()
            ) {

                // Compact header.
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text(
                        text = "VangtiChai",
                        style = MaterialTheme.typography.titleLarge,
                        modifier = Modifier.weight(1f)
                    )

                    Text(
                        text = "Taka: ${vm.amount}",
                        style = MaterialTheme.typography.titleMedium,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis
                    )
                }

                Spacer(Modifier.height(8.dp))

                if (isLandscape) {

                    // LANDSCAPE
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .weight(1f),
                        horizontalArrangement = Arrangement.spacedBy(8.dp),
                        verticalAlignment = Alignment.Top
                    ) {

                        ChangeTable(
                            items = vm.change,
                            modifier = Modifier
                                .weight(1f)
                                .fillMaxHeight()
                        )

                        Keypad(
                            vm = vm,
                            modifier = Modifier
                                .fillMaxWidth(0.40f)
                                .widthIn(max = 320.dp),
                            buttonHeight = 48.dp
                        )
                    }

                } else {

                    // PORTRAIT
                    Column(
                        modifier = Modifier
                            .fillMaxWidth()
                            .weight(1f),
                        verticalArrangement = Arrangement.spacedBy(8.dp)
                    ) {

                        ChangeTable(
                            items = vm.change,
                            modifier = Modifier
                                .fillMaxWidth()
                                .weight(1f)
                        )

                        Keypad(
                            vm = vm,
                            modifier = Modifier.fillMaxWidth(),
                            buttonHeight = 52.dp
                        )
                    }
                }
            }
        }
    }
}
