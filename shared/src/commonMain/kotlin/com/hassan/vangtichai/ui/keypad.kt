package com.hassan.vangtichai.ui

import androidx.compose.foundation.layout.*
import androidx.compose.material3.Button
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import com.hassan.vangtichai.viewmodel.MainViewModel

@Composable
fun Keypad(
    vm: MainViewModel,
    modifier: Modifier = Modifier,
    buttonHeight: Dp = 52.dp
) {
    Column(
        modifier = modifier,
        verticalArrangement = Arrangement.spacedBy(6.dp)
    ) {

        NumberRow(
            7, 8, 9,
            vm = vm,
            buttonHeight = buttonHeight
        )

        NumberRow(
            4, 5, 6,
            vm = vm,
            buttonHeight = buttonHeight
        )

        NumberRow(
            1, 2, 3,
            vm = vm,
            buttonHeight = buttonHeight
        )

        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.spacedBy(6.dp)
        ) {

            Button(
                onClick = { vm.clear() },
                modifier = Modifier
                    .weight(1f)
                    .height(buttonHeight)
            ) {
                Text("C")
            }

            Button(
                onClick = { vm.appendDigit(0) },
                modifier = Modifier
                    .weight(1f)
                    .height(buttonHeight)
            ) {
                Text("0")
            }
        }
    }
}

@Composable
private fun NumberRow(
    a: Int,
    b: Int,
    c: Int,
    vm: MainViewModel,
    buttonHeight: Dp
) {
    Row(
        modifier = Modifier.fillMaxWidth(),
        horizontalArrangement = Arrangement.spacedBy(6.dp)
    ) {

        NumberButton(
            number = a,
            vm = vm,
            buttonHeight = buttonHeight,
            modifier = Modifier.weight(1f)
        )

        NumberButton(
            number = b,
            vm = vm,
            buttonHeight = buttonHeight,
            modifier = Modifier.weight(1f)
        )

        NumberButton(
            number = c,
            vm = vm,
            buttonHeight = buttonHeight,
            modifier = Modifier.weight(1f)
        )
    }
}

@Composable
private fun NumberButton(
    number: Int,
    vm: MainViewModel,
    buttonHeight: Dp,
    modifier: Modifier = Modifier
) {
    Button(
        onClick = {
            vm.appendDigit(number)
        },
        modifier = modifier.height(buttonHeight)
    ) {
        Text(number.toString())
    }
}
