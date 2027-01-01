# Changelog

## v2.6.5

- Preserve untouched input declarations and avoid inserting text output while editing model inputs.
- Allow unchecking Text for non-text models; validate at least one selected input before submission.
- Support empty output capability lists in provider backups.

## v2.6.4

- Added per-model Text, Image, Audio, Video and PDF input checkboxes; new manual and discovered models select all five by default.
- Use native OpenCode v2 `capabilities.input` and `capabilities.output`, preserving other capability settings during edits.
- Retain input/output declarations in provider imports and exports, with strict validation and support for older backups without capability fields.

## v2.6.3

Compatible with OpenCode v2.6.3.

### Added

- Changelog tab that displays the contents of `Changelog.md`.
- General Settings tab grouping Change password, IP Blacklist and Import / Export JSON.

### Changed

- Moved Custom provider to the first position in the settings navigation.
- Integrated the module navigation into the native OpenCode v2.6.3 Settings screen beside About, with the floating launcher kept as a fallback.
- Made the settings dialog width responsive up to 1200px.
- Updated the module version to 2.6.3.

### Fixed

- OpenCode version checks and updates now recognize OpenCode v2 and v1 from 1.18.20 installed globally with npm (`@opencode/cli` or `opencode-ai`) at a fixed root-managed path shared with the service.

## v2.0.5

- Added the built-in OpenCode model catalog to Show in model selector, with individual and provider-group switches.
- Built-in providers remain read-only and are excluded from custom-provider exports.

## v2.0.4

- Fixed dependency permissions when updating under a restrictive service umask.
- Included the clean-archive installer bootstrap fix.

## v2.0.3

- Fixed clean-archive installer bootstrap.

## v2.0.2

- Added bulk model controls and the Import / Export JSON tab.

## v2.0.1

- Added provider backups and compact settings.

## v2.0.0

- Added IP blacklist administration and admin UI improvements.
