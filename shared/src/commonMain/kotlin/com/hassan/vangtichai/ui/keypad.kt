package com.hassan.vangtichai.ui

import androidx.compose.foundation.layout.*
import androidx.compose.material3.Button
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import com.hassan.vangtichai.viewmodel.MainViewModel

private val keypad = listOf(

    listOf(7,8,9),

    listOf(4,5,6),

    listOf(1,2,3)
)

@Composable
fun Keypad(vm: MainViewModel) {

    Column {

        NumberRow(7, 8, 9, vm)

        Spacer(Modifier.height(8.dp))

        NumberRow(4, 5, 6, vm)

        Spacer(Modifier.height(8.dp))

        NumberRow(1, 2, 3, vm)

        Spacer(Modifier.height(8.dp))

        Row {

            Button(
                onClick = { vm.clear() },
                modifier = Modifier
    .width(72.dp)
    .height(72.dp)
            ) {
                Text("C")
            }

            Spacer(Modifier.width(8.dp))

            Button(
                onClick = { vm.appendDigit(0) },
                modifier = Modifier
    .width(72.dp)
    .height(72.dp)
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
    vm: MainViewModel
) {

    Row {

        NumberButton(a, vm)

        Spacer(Modifier.width(8.dp))

        NumberButton(b, vm)

        Spacer(Modifier.width(8.dp))

        NumberButton(c, vm)
    }
}

@Composable
private fun NumberButton(
    number: Int,
    vm: MainViewModel
) {

    Button(
        onClick = {
            vm.appendDigit(number)
        },
        modifier = Modifier
    .width(72.dp)
    .height(72.dp)
    ) {

        Text(number.toString())
    }
}
