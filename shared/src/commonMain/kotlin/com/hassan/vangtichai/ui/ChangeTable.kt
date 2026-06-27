package com.hassan.vangtichai.ui

import androidx.compose.foundation.border
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import com.hassan.vangtichai.model.ChangeItem

@Composable
fun ChangeTable(
    items: List<ChangeItem>,
    modifier: Modifier = Modifier
) {

    Column(
        modifier = modifier
            .border(1.dp, MaterialTheme.colorScheme.outline)
    ) {

        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(10.dp)
        ) {

            Text(
                "Note",
                modifier = Modifier.weight(1f)
            )

            Text(
                "Count"
            )
        }

        LazyColumn {

            items(items) { item ->

                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(
                            horizontal = 10.dp,
                            vertical = 8.dp
                        ),
                    verticalAlignment = Alignment.CenterVertically
                ) {

                    Text(
                        text = "${item.note}",
                        modifier = Modifier.weight(1f)
                    )

                    Text(
                        text = "${item.count}"
                    )
                }
            }
        }
    }
}
