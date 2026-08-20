# VangtiChai

VangtiChai is an Android application for calculating the optimal breakdown of a monetary amount into Bangladeshi Taka (৳) denominations.

The application provides a simple numeric keypad for entering an amount and immediately displays the required number of notes or coins for each supported denomination.

## Features

- Fast Taka denomination calculation
- Simple numeric keypad input
- Clear/reset functionality
- Responsive Android UI
- Portrait and landscape orientation support
- Safe layout handling for system bars and display cutouts
- Compact denomination table
- Built with Kotlin and Compose
- Separation of UI, business logic, model, and state management

## Supported Denominations

VangtiChai calculates change using the following denominations:

| Denomination | Type |
|---:|---|
| ৳500 | Note |
| ৳100 | Note |
| ৳50 | Note |
| ৳20 | Note |
| ৳10 | Note |
| ৳5 | Note/Coin |
| ৳2 | Note/Coin |
| ৳1 | Coin |

The calculation uses a greedy denomination algorithm, starting with the highest denomination and proceeding toward the lowest.

## How It Works

For a given amount, VangtiChai determines how many units of each denomination are required.

For example, for:

```text
৳786
```

the application calculates:

```text
৳500 × 1
৳100 × 2
৳50  × 1
৳20  × 1
৳10  × 1
৳5   × 1
৳1   × 1
```

The calculation continues until the complete amount has been represented.

## Technology Stack

- Kotlin
- Compose
- Android
- Gradle
- Android Studio
- AndroidX Lifecycle / ViewModel

## Project Structure

```text
VangtiChai/
│
├── androidApp/
│   └── src/main/
│       ├── AndroidManifest.xml
│       └── kotlin/
│           └── com/hassan/vangtichai/
│               └── MainActivity.kt
│
├── shared/
│   └── src/
│       ├── commonMain/
│       │   └── kotlin/com/hassan/vangtichai/
│       │       ├── App.kt
│       │       ├── logic/
│       │       │   └── ChangeCalculator.kt
│       │       ├── model/
│       │       │   └── ChangeItem.kt
│       │       ├── ui/
│       │       │   ├── ChangeTable.kt
│       │       │   └── keypad.kt
│       │       └── viewmodel/
│       │           └── MainViewModel.kt
│       │
│       └── androidMain/
│
├── gradle/
├── build.gradle.kts
├── settings.gradle.kts
├── gradle.properties
├── gradlew
├── gradlew.bat
├── README.md
└── AI_DECLARATION.md
```

## Architecture

The application separates presentation, state management, and calculation logic.

```text
User Input
    │
    ▼
Keypad
    │
    ▼
MainViewModel
    │
    ▼
ChangeCalculator
    │
    ▼
List<ChangeItem>
    │
    ▼
ChangeTable
```

### UI Layer

The Compose UI is responsible for:

- displaying the entered amount
- rendering the denomination table
- providing numeric input
- adapting the layout to portrait and landscape orientations

### ViewModel

`MainViewModel` maintains the current amount and exposes the calculated denomination breakdown to the UI.

### Calculation Logic

`ChangeCalculator` contains the denomination calculation logic independently of the UI.

### Model

`ChangeItem` represents a denomination and its calculated count.

## Responsive Layout

VangtiChai adapts its interface according to the available screen dimensions.

### Portrait

The denomination table and keypad are arranged vertically.

```text
┌──────────────────────────┐
│ VangtiChai       Taka: 0 │
├──────────────────────────┤
│                          │
│    Denomination Table    │
│                          │
├──────────────────────────┤
│       Numeric Keypad     │
└──────────────────────────┘
```

### Landscape

The table and keypad are positioned side by side to make efficient use of horizontal space.

```text
┌───────────────────────────────────────────┐
│ VangtiChai                        Taka: 0 │
├───────────────────────┬───────────────────┤
│                       │                   │
│  Denomination Table   │  Numeric Keypad   │
│                       │                   │
└───────────────────────┴───────────────────┘
```

The application also accounts for Android safe drawing insets to prevent interactive content from being obscured by system bars or display cutouts.

## Getting Started

### Requirements

Before building the project, install:

- Android Studio
- Android SDK
- Android SDK Build Tools
- JDK supported by the project's Gradle configuration
- Git

### Clone the Repository

```bash
git clone https://github.com/thassanauvy/VangtiChai.git
cd VangtiChai
```

### Open in Android Studio

1. Launch Android Studio.
2. Select **Open**.
3. Select the root `VangtiChai` directory.
4. Allow Android Studio to complete the Gradle synchronization.
5. Install any requested Android SDK components.
6. Select the `androidApp` run configuration.
7. Select an emulator or connected Android device.
8. Click **Run**.

## Build from the Command Line

On Linux or macOS:

```bash
./gradlew :androidApp:assembleDebug
```

On Windows:

```bat
gradlew.bat :androidApp:assembleDebug
```

A successful build should finish with:

```text
BUILD SUCCESSFUL
```

## Running on a Physical Device

1. Enable **Developer Options** on the Android device.
2. Enable **USB Debugging**.
3. Connect the device to the computer.
4. Accept the debugging authorization prompt.
5. Select the device in Android Studio.
6. Run `androidApp`.

## Development

Most application functionality is located under:

```text
shared/src/commonMain/kotlin/com/hassan/vangtichai/
```

Changes to the UI can be made under:

```text
ui/
```

Application state is managed under:

```text
viewmodel/
```

The denomination calculation is located under:

```text
logic/
```

## AI Assistance

AI-assisted development tools were used during parts of the development and documentation process.

The scope of this assistance and the responsibility for the resulting work are documented separately in:

```text
AI_DECLARATION.md
```

## License

No license has currently been specified for this project.
