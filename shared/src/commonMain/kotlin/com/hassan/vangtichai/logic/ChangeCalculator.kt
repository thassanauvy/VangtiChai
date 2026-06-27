package com.hassan.vangtichai.logic

import com.hassan.vangtichai.model.ChangeItem

object ChangeCalculator {

    private val notes = listOf(
        500,
        100,
        50,
        20,
        10,
        5,
        2,
        1
    )

    fun calculate(amount: Int): List<ChangeItem> {

        var remaining = amount

        return notes.map { note ->

            val count = remaining / note

            remaining %= note

            ChangeItem(note, count)
        }
    }
}
