package com.hassan.vangtichai.viewmodel

import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import androidx.lifecycle.ViewModel
import com.hassan.vangtichai.logic.ChangeCalculator
import com.hassan.vangtichai.model.ChangeItem

class MainViewModel : ViewModel() {

    var amount by mutableStateOf(0)
        private set

    var change by mutableStateOf(
        ChangeCalculator.calculate(0)
    )
        private set

    fun appendDigit(digit: Int) {
        amount = amount * 10 + digit
        updateChange()
    }

    fun clear() {
        amount = 0
        updateChange()
    }

    private fun updateChange() {
        change = ChangeCalculator.calculate(amount)
    }
}
