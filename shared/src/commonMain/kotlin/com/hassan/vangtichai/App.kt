package com.hassan.vangtichai

import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.hassan.vangtichai.viewmodel.MainViewModel
import com.hassan.vangtichai.ui.Keypad
import com.hassan.vangtichai.ui.ChangeTable

@Composable
fun App() {

    val vm = remember { MainViewModel() }

    MaterialTheme {

        Column(
    modifier = Modifier
        .fillMaxSize()
        .padding(16.dp)
) {

    Text(
        text = "VangtiChai",
        style = MaterialTheme.typography.headlineMedium
    )

    Spacer(Modifier.height(12.dp))

    Text(
        text = "Taka: ${vm.amount}",
        style = MaterialTheme.typography.headlineSmall
    )

    Spacer(Modifier.height(20.dp))

    Row(
        modifier = Modifier.fillMaxSize()
    ) {

        ChangeTable(
            items = vm.change,
            modifier = Modifier.weight(1f)
        )

        Spacer(Modifier.width(16.dp))

        Keypad(vm)
    }
}
    }
}
