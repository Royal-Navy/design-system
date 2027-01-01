# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [4.71.1](https://github.com/Royal-Navy/design-system/compare/4.71.0...4.71.1) (2027-01-01)

**Note:** Version bump only for package royal-navy-design-system

# [4.71.0](https://github.com/Royal-Navy/design-system/compare/4.70.0...4.71.0) (2026-12-17)

### Bug Fixes

- **DescriptionList:** Name the toggle button with its visible text ([46a20f1](https://github.com/Royal-Navy/design-system/commit/46a20f15778c6dbf65cb9702361297c174706db7))
- **TopLevelNavigation:** Include visible text in button names ([c0f6937](https://github.com/Royal-Navy/design-system/commit/c0f6937eba32435f3b36dcfd1c4043ce88cc84e1))

### Features

- **DarkTheme:** Add an opt-in dark theme behind unstable_colorModes ([55aec64](https://github.com/Royal-Navy/design-system/commit/55aec648a6941aaedeed4dc5350b686e6a6e09f8))
- **DataGrid:** Add showRowsPerPage to hide the pagination select ([aeaae26](https://github.com/Royal-Navy/design-system/commit/aeaae263b7c65609d5959bd48ac60d8c321b463a))
- **TablePagination:** Add showRowsPerPage to hide the select ([a52f9d8](https://github.com/Royal-Navy/design-system/commit/a52f9d89fe3f8cbfc8531962568b522fb533bce5))
- **TablePagination:** Reject rows per page props when select is hidden ([3a6ccb7](https://github.com/Royal-Navy/design-system/commit/3a6ccb78abf56e41558a6c657c3905b0a51a84d0))

# [4.70.0](https://github.com/Royal-Navy/design-system/compare/4.69.1...4.70.0) (2026-12-16)

### Bug Fixes

- **FloatingBox:** Avoid half-pixel rounding of left and right arrows ([66a58bc](https://github.com/Royal-Navy/design-system/commit/66a58bc0fd774e4ac9b50b06cb3e6b4f229418a6))
- **Jest:** Transform ESM-only uuid instead of forcing its CJS entry ([56b7d9b](https://github.com/Royal-Navy/design-system/commit/56b7d9b5708ba21287305ff2503d9c396b8a252e))

### Features

- **Components:** Support importing from React Server Components ([ea2df2c](https://github.com/Royal-Navy/design-system/commit/ea2df2cf1546c66b9650916f0b10c6972b956343))
- **FloatingBox:** Migrate from Popper to Floating UI ([77d9158](https://github.com/Royal-Navy/design-system/commit/77d9158d6f8f1090f93350fedc88f69def4af613))

## [4.69.1](https://github.com/Royal-Navy/design-system/compare/4.69.0...4.69.1) (2026-12-14)

### Bug Fixes

- **ESLint:** Migrate to flat config for ESLint 10 ([23eccf4](https://github.com/Royal-Navy/design-system/commit/23eccf4ee50fe85b9f131f906571335a73af3cbc))

# [4.69.0](https://github.com/Royal-Navy/design-system/compare/4.68.2...4.69.0) (2026-12-14)

### Bug Fixes

- **Checkbox:** Show not-allowed cursor on disabled IndeterminateCheckbox ([c629770](https://github.com/Royal-Navy/design-system/commit/c629770f69f3ea7227b480229ec3f843e2702bb1))
- **CI:** Merge Dependabot PRs with a merge commit, not a squash ([f733b55](https://github.com/Royal-Navy/design-system/commit/f733b552d66ca6dc5adc5f8e8c44e6efd0a13eec))
- **FloatingBox:** Centre left and right placed arrows on their target ([0d8a95d](https://github.com/Royal-Navy/design-system/commit/0d8a95d85f2d3da0f2a54c777257c9abd597752f))
- **Sidebar:** Keep a nav item link's own onClick handler ([04cff91](https://github.com/Royal-Navy/design-system/commit/04cff9197d7cc4c03b0baf863c71e5f7bcf56d7f))
- **Sidebar:** Label the secondary nav landmark ([821e506](https://github.com/Royal-Navy/design-system/commit/821e50601248d0289ef773c9ae75dd6cf453b582))

### Features

- **DataGrid:** Show why a row cannot be selected ([e040ecc](https://github.com/Royal-Navy/design-system/commit/e040ecce3b50e61eaa39f81745089ca4eef3b2bf))
- **Sidebar:** Add secondary navigation pinned above the user ([f8652ff](https://github.com/Royal-Navy/design-system/commit/f8652ff530fdabe236d99df7fa08224f7bf2a725))

## [4.68.2](https://github.com/Royal-Navy/design-system/compare/4.68.1...4.68.2) (2026-12-10)

### Bug Fixes

- **Switch:** Keep the danger colour on a disabled selected option ([d0e2f59](https://github.com/Royal-Navy/design-system/commit/d0e2f59b4471fbb6bbf6e17f8ff500bc4118abea))
- **Toast:** Show the time each toast was shown ([2751411](https://github.com/Royal-Navy/design-system/commit/2751411d0a627f2ddeab6c19901bdfd93a4d86ba))

## [4.68.1](https://github.com/Royal-Navy/design-system/compare/4.68.0...4.68.1) (2026-12-08)

### Bug Fixes

- **Switch:** Keep the invalid outline unbroken beside the focused option ([ffcd191](https://github.com/Royal-Navy/design-system/commit/ffcd19164619f195e4b3486e6f9df819424268f3))
- **Switch:** Keep the variant focus colour when small or invalid ([9ae8d22](https://github.com/Royal-Navy/design-system/commit/9ae8d22ff13abdd6a0acdee2af82ffdd6490aa22))
- **Switch:** Show the whole focus ring beside the selected option ([c31a686](https://github.com/Royal-Navy/design-system/commit/c31a686e80d88b481de35b6b3f7e626398d1dfc9))

# [4.68.0](https://github.com/Royal-Navy/design-system/compare/4.67.0...4.68.0) (2026-12-08)

### Features

- **Switch:** Add success, warning and neutral option variants ([2f043ed](https://github.com/Royal-Navy/design-system/commit/2f043edbed9e00759beb69187468c8e1681782d7))
- **Switch:** Expose the options as an accessible radio group ([67653bf](https://github.com/Royal-Navy/design-system/commit/67653bf1658a17ea16c85369dec13b3a8e958c62))

# [4.67.0](https://github.com/Royal-Navy/design-system/compare/4.66.0...4.67.0) (2026-12-02)

### Features

- **Autocomplete:** Virtualise large option lists ([5fdc397](https://github.com/Royal-Navy/design-system/commit/5fdc3974de3e97c6a3dd6877126c329d2f6113ea))
- **SelectBase:** Add option list virtualisation hook ([eb413c2](https://github.com/Royal-Navy/design-system/commit/eb413c2c1fe6da6e3d1a4b51fae601262933e1cf))
- **Select:** Virtualise large option lists ([ea15df1](https://github.com/Royal-Navy/design-system/commit/ea15df137b822afc0743f263e5df6da9adcce111))

# [4.66.0](https://github.com/Royal-Navy/design-system/compare/4.65.0...4.66.0) (2026-12-01)

### Features

- **Toggle:** Add accessible Toggle component ([1367983](https://github.com/Royal-Navy/design-system/commit/136798343d5e3203d593c09ad492d2dd3de6bd11))

# [4.65.0](https://github.com/Royal-Navy/design-system/compare/4.64.4...4.65.0) (2026-11-24)

### Bug Fixes

- **TabSet:** Extend underline rule across scrollable tab sets ([901e0d1](https://github.com/Royal-Navy/design-system/commit/901e0d135007f8d9eed3a548711953bb4b90b631))
- **TabSet:** Remove gap under scrollable tabs ([2495661](https://github.com/Royal-Navy/design-system/commit/2495661bd2c52e9d1048e2a2c81b7447ffc53b3f))

### Features

- **TabNav:** Add underline variant ([c5c122c](https://github.com/Royal-Navy/design-system/commit/c5c122c30dc694635322299057c468111c4cf1c7))
- **TabSet:** Add underline variant ([39e2e2f](https://github.com/Royal-Navy/design-system/commit/39e2e2f5c8df8f3217ef355a16229915d6fb40b8))
- **TabSet:** Reduce boxed tab height ([d07cd33](https://github.com/Royal-Navy/design-system/commit/d07cd33863b18e67272db3b69e345fef1404ac94))

## [4.64.4](https://github.com/Royal-Navy/design-system/compare/4.64.3...4.64.4) (2026-11-12)

### Bug Fixes

- **Build:** Declare sideEffects in the ES build package.json ([52d958c](https://github.com/Royal-Navy/design-system/commit/52d958c88abfd6aeb897ce22b7f9df4d07de2470))

## [4.64.3](https://github.com/Royal-Navy/design-system/compare/4.64.2...4.64.3) (2026-11-12)

### Bug Fixes

- **ReactComponentLibrary:** Upgrade date-fns to 3 for clean ES imports ([919373e](https://github.com/Royal-Navy/design-system/commit/919373e0b0ce97e0b04d2786a8ba52da0a1d99fd)), closes [#4105](https://github.com/Royal-Navy/design-system/issues/4105)

## [4.64.2](https://github.com/Royal-Navy/design-system/compare/4.64.1...4.64.2) (2026-11-11)

### Bug Fixes

- **TextInput:** Float the label when the browser autofills the input ([59d2a4f](https://github.com/Royal-Navy/design-system/commit/59d2a4fb0eaee20f9cbdc31f90bfe1364c3c1bc7))

## [4.64.1](https://github.com/Royal-Navy/design-system/compare/4.64.0...4.64.1) (2026-11-09)

### Bug Fixes

- **Button:** Centre icons and loader within the button padding ([5358a10](https://github.com/Royal-Navy/design-system/commit/5358a100a20fbb55ebd4244fd3f1358b1b92f9dc))

# [4.64.0](https://github.com/Royal-Navy/design-system/compare/4.63.1...4.64.0) (2026-11-05)

### Features

- **Popover:** Allow visibility to be controlled ([7ae5468](https://github.com/Royal-Navy/design-system/commit/7ae54689f168c10e68d8e394777a9574707a27f5))

## [4.63.1](https://github.com/Royal-Navy/design-system/compare/4.63.0...4.63.1) (2026-11-05)

### Bug Fixes

- **Popover:** Close when the target is clicked again ([47e5826](https://github.com/Royal-Navy/design-system/commit/47e58262825eb1926ab0caee60e60dfbc1a39408))
- **Popover:** Keep the target mounted across re-renders ([a89ab8f](https://github.com/Royal-Navy/design-system/commit/a89ab8fce508fc0d762ed134e915c17af85fd7c0))
- **Sheet:** Keep the button mounted across re-renders ([73ee953](https://github.com/Royal-Navy/design-system/commit/73ee953e9945b2721cd85fcba84b0e04fd1fe4cc))

# [4.63.0](https://github.com/Royal-Navy/design-system/compare/4.62.0...4.63.0) (2026-11-04)

### Features

- **DataGrid:** Add standard pagination variant using TablePagination ([9a5b46a](https://github.com/Royal-Navy/design-system/commit/9a5b46a80ae157917201c55de4d36991ef3bdda4))

# [4.62.0](https://github.com/Royal-Navy/design-system/compare/4.61.4...4.62.0) (2026-11-04)

### Features

- **Checkbox:** Add a small size to Checkbox ([d6175cd](https://github.com/Royal-Navy/design-system/commit/d6175cdaa0c15d6fe0ae945fa981b577e492180c))
- **DatePicker:** Add a small size to DatePicker ([887a0df](https://github.com/Royal-Navy/design-system/commit/887a0dfcfd2728b6c1d211b0749d7d6204d090ab))
- **Radio:** Add a small size to Radio ([4ca2b61](https://github.com/Royal-Navy/design-system/commit/4ca2b615b4418db405052ae4e319c7c2da0936a1))
- **Select:** Add a small size to Select and Autocomplete ([248fd5d](https://github.com/Royal-Navy/design-system/commit/248fd5d3faa669121131069b7c8b13176e06bdf2))
- **TextArea:** Add a small size to TextArea ([32dfc38](https://github.com/Royal-Navy/design-system/commit/32dfc381980bba7919098433bbfe47d6ffdee240))
- **TextInput:** Add a small size to TextInput ([284924a](https://github.com/Royal-Navy/design-system/commit/284924ae6671dda45844b3dab58c64ec4359e7e0))

## [4.61.4](https://github.com/Royal-Navy/design-system/compare/4.61.3...4.61.4) (2026-11-04)

### Bug Fixes

- **Modal:** Invoke onClose when closed with Escape ([d14dae5](https://github.com/Royal-Navy/design-system/commit/d14dae555324adf6f6e0ec1df902b86f6b084843))

## [4.61.3](https://github.com/Royal-Navy/design-system/compare/4.61.2...4.61.3) (2026-11-03)

### Bug Fixes

- **RowsPerPage:** Size the select to its label ([c699b97](https://github.com/Royal-Navy/design-system/commit/c699b973e5013f226b2395352aee7b5d0fa56051))

## [4.61.2](https://github.com/Royal-Navy/design-system/compare/4.61.1...4.61.2) (2026-11-03)

**Note:** Version bump only for package royal-navy-design-system

## [4.61.1](https://github.com/Royal-Navy/design-system/compare/4.61.0...4.61.1) (2026-10-29)

### Bug Fixes

- **Field:** Let the reserved error line stand in for the field margin ([7c3b7bf](https://github.com/Royal-Navy/design-system/commit/7c3b7bfab5ad753b2613f4cbd5f1ea0f0dbc282e))

# [4.61.0](https://github.com/Royal-Navy/design-system/compare/4.60.0...4.61.0) (2026-10-29)

### Features

- **Field:** Add an option to reserve space for the error message ([b18f68a](https://github.com/Royal-Navy/design-system/commit/b18f68a0e8e917e2d5fafb51c9c68bf83b4378e2))

# [4.60.0](https://github.com/Royal-Navy/design-system/compare/4.59.0...4.60.0) (2026-10-28)

### Bug Fixes

- **IconLibrary:** Emit fully specified ES modules ([a67b608](https://github.com/Royal-Navy/design-system/commit/a67b60852fb0db6cd3351e20b76485f5dc7e8cee))
- **ReactComponentLibrary:** Emit ES modules that load in Node ([c5abfc6](https://github.com/Royal-Navy/design-system/commit/c5abfc6c7340008a3f404f443413466a0c16a3dc))
- **ReactComponentLibrary:** Only compile own source in the CJS build ([f3f41be](https://github.com/Royal-Navy/design-system/commit/f3f41bed1190cb2a40c84ad2e99a274160c44590))
- **ReactComponentLibrary:** Only rewrite imports in the CLI ES build ([56eaeaa](https://github.com/Royal-Navy/design-system/commit/56eaeaa76960939a1e066ffdb448b1987a96378d))
- **ReactComponentLibrary:** Stop Storybook compiling workspace builds ([bcbaae4](https://github.com/Royal-Navy/design-system/commit/bcbaae436004028bdf9a941ad5a78781181daed1))

### Features

- **DesignTokens:** Add an ES module build ([6cec4e2](https://github.com/Royal-Navy/design-system/commit/6cec4e2e5ef5d77d6f2109c614c8a455f2dbf82d))
- **IconLibrary:** Export individual icon modules ([86c8e0b](https://github.com/Royal-Navy/design-system/commit/86c8e0ba911fe6adb6d84b82be22f2a7cd07f5e7))

### Performance Improvements

- **ReactComponentLibrary:** Import icons from their own modules ([770a13b](https://github.com/Royal-Navy/design-system/commit/770a13b91e3f33ba5f15257df421ee742406f4e0))

# [4.59.0](https://github.com/Royal-Navy/design-system/compare/4.58.0...4.59.0) (2026-10-27)

### Bug Fixes

- **DataGrid:** Allow columns to be set to a fixed 150px width ([9ba97a0](https://github.com/Royal-Navy/design-system/commit/9ba97a00dc4a920b4610eb82688439e9d68dc9d7))

### Features

- **IconLibrary:** Add unfilled variants of Material Symbols icons ([1c42bcd](https://github.com/Royal-Navy/design-system/commit/1c42bcdc303d25e4b0337b7977688304f7530bef))

# [4.58.0](https://github.com/Royal-Navy/design-system/compare/4.57.0...4.58.0) (2026-10-22)

### Features

- **IconLibrary:** Update the icon-library with latest from google ([a7b7028](https://github.com/Royal-Navy/design-system/commit/a7b7028bf6e9db11cbff1aa6e2eaccc0d4762e18))

# [4.57.0](https://github.com/Royal-Navy/design-system/compare/4.56.1...4.57.0) (2026-10-21)

### Features

- **NavigationCard:** Allow for custom color values to be set ([98eec2c](https://github.com/Royal-Navy/design-system/commit/98eec2c97333ef3c2680391a4d57ae2162148209))

## [4.56.1](https://github.com/Royal-Navy/design-system/compare/4.56.0...4.56.1) (2026-10-15)

### Bug Fixes

- **Sidebar:** Key link items directly instead of via Children.toArray ([3d85e6a](https://github.com/Royal-Navy/design-system/commit/3d85e6ae788c3c6e4a02e7638250fd6808a12b03))

# [4.56.0](https://github.com/Royal-Navy/design-system/compare/4.55.1...4.56.0) (2026-10-14)

### Bug Fixes

- **CI:** Resolve issue with chromatic build always targeting master ([23772ea](https://github.com/Royal-Navy/design-system/commit/23772ea007a0c113b06655a23a3221ba301dd185))

### Features

- **Sidebar:** Add extra link support in the Sidebar component ([7c767b0](https://github.com/Royal-Navy/design-system/commit/7c767b040f845ee25f6c239cdd8228f69b9d6108))

## [4.55.1](https://github.com/Royal-Navy/design-system/compare/4.55.0...4.55.1) (2026-10-12)

**Note:** Version bump only for package royal-navy-design-system

# [4.55.0](https://github.com/Royal-Navy/design-system/compare/4.54.0...4.55.0) (2026-10-09)

### Features

- **SelectBase:** Add support for multiple badges in the select base ([40b2fe6](https://github.com/Royal-Navy/design-system/commit/40b2fe67b44c376fc9929ac3bb7787121215a949))

# [4.54.0](https://github.com/Royal-Navy/design-system/compare/4.53.0...4.54.0) (2026-08-28)

### Features

- **DataGrid:** add emptyStateMessage and emptyStateIcon props ([09e7d72](https://github.com/Royal-Navy/design-system/commit/09e7d72b9827e86e65000407d9c5bf4ac59dbff0))

# [4.53.0](https://github.com/Royal-Navy/design-system/compare/4.52.1...4.53.0) (2026-08-18)

### Features

- **DataGrid:** Add compact table prop for tighter spacing between rows ([46721e6](https://github.com/Royal-Navy/design-system/commit/46721e63fc9e4a57dee2f6d22c7b917f289576ca))

## [4.52.1](https://github.com/Royal-Navy/design-system/compare/4.52.0...4.52.1) (2026-08-03)

### Bug Fixes

- **Build:** Emit type declarations under dist/types/src ([154acd7](https://github.com/Royal-Navy/design-system/commit/154acd7223224910cf3956ab55189c9c60107203))

# [4.52.0](https://github.com/Royal-Navy/design-system/compare/4.51.3...4.52.0) (2026-08-03)

### Features

- **NavigationCard:** Add navigation card built on CardFrame ([325142d](https://github.com/Royal-Navy/design-system/commit/325142d8301e32aed7297295b612ed3b044aa246))
- **NavigationCard:** Reserve icon space and document overlay caveats ([47fe6f6](https://github.com/Royal-Navy/design-system/commit/47fe6f61c8db027d97330200e187eabaf61ac0c1))

## [4.51.3](https://github.com/Royal-Navy/design-system/compare/4.51.2...4.51.3) (2026-06-30)

**Note:** Version bump only for package royal-navy-design-system

## [4.51.2](https://github.com/Royal-Navy/design-system/compare/4.51.1...4.51.2) (2026-06-26)

### Bug Fixes

- **DataGrid:** Keep footer below floating overlays in z-index stack ([6c4f69e](https://github.com/Royal-Navy/design-system/commit/6c4f69e6a73568c4ec196a151945e9814fcfca60))

## [4.51.1](https://github.com/Royal-Navy/design-system/compare/4.51.0...4.51.1) (2026-06-24)

### Bug Fixes

- **Select:** Fix focus ring when dropdown opens above ([85d0ca4](https://github.com/Royal-Navy/design-system/commit/85d0ca44f23afbd6b94323dda00ee9bf1bc36378))

# [4.51.0](https://github.com/Royal-Navy/design-system/compare/4.50.0...4.51.0) (2026-06-16)

### Features

- **SectionDivider:** Add icon support to the left of the title ([8cd52ab](https://github.com/Royal-Navy/design-system/commit/8cd52abb70d5d579f379f770e547e9a1120760ee))

# [4.50.0](https://github.com/Royal-Navy/design-system/compare/4.49.1...4.50.0) (2026-02-25)

### Bug Fixes

- **Docs:** Add CNAME file for Storybook custom domain ([22873b5](https://github.com/Royal-Navy/design-system/commit/22873b5732ad72f3f860f05baa3a93547f35c109))

### Features

- **Switch:** Add variants to the switch options ([5d7422e](https://github.com/Royal-Navy/design-system/commit/5d7422e1895b4a89f7e07c80d9e4c9b8b351ac97))

## [4.49.1](https://github.com/Royal-Navy/design-system/compare/4.49.0...4.49.1) (2025-12-13)

### Bug Fixes

- **Select:** Resolve errors cause by select isMulti feature ([440ef86](https://github.com/Royal-Navy/design-system/commit/440ef866ea7a1c058edbc8bffe17608ed97319cd))

# [4.49.0](https://github.com/Royal-Navy/design-system/compare/4.48.2...4.49.0) (2025-12-12)

### Features

- **MultiSelect:** Add multi select variant into the current select ([5b350b0](https://github.com/Royal-Navy/design-system/commit/5b350b02024b5d324272d428c1358119fdfb59e6))

## [4.48.2](https://github.com/Royal-Navy/design-system/compare/4.48.1...4.48.2) (2025-11-26)

### Bug Fixes

- **Popover:** Fix popovers from staying open on fast mouse movements ([4ab2c2b](https://github.com/Royal-Navy/design-system/commit/4ab2c2bde3dd667e117ccb031fd5cd4a98edec9a))

## [4.48.1](https://github.com/Royal-Navy/design-system/compare/4.48.0...4.48.1) (2025-11-26)

### Bug Fixes

- **Alert:** Remove margin on top of Dismiss button ([c5cfa6c](https://github.com/Royal-Navy/design-system/commit/c5cfa6c736f4351338b0873cc81613e761ac12bf))

# [4.48.0](https://github.com/Royal-Navy/design-system/compare/4.47.2...4.48.0) (2025-11-21)

### Features

- **Modal:** Show loading spinner if onClick is async ([801c9a7](https://github.com/Royal-Navy/design-system/commit/801c9a71a2a331fb62a21dfe10318682bdab4861))

## [4.47.2](https://github.com/Royal-Navy/design-system/compare/4.47.1...4.47.2) (2025-10-09)

### Bug Fixes

- **DatePicker:** Adjust cursor when isRange is true ([763fa5c](https://github.com/Royal-Navy/design-system/commit/763fa5c9693e1915603c218aa1e0ca43a7e2e0d1))

## [4.47.1](https://github.com/Royal-Navy/design-system/compare/4.47.0...4.47.1) (2025-10-03)

**Note:** Version bump only for package royal-navy-design-system

# [4.47.0](https://github.com/Royal-Navy/design-system/compare/4.46.0...4.47.0) (2025-10-01)

### Features

- **DataGrid:** Expose autoResetPageIndex ([af6b961](https://github.com/Royal-Navy/design-system/commit/af6b961d51c17d25ece0a65eebabad865b264ec1))

# [4.46.0](https://github.com/Royal-Navy/design-system/compare/4.45.0...4.46.0) (2025-09-17)

### Features

- **IconLibrary:** Add additional icons ([a9d72bd](https://github.com/Royal-Navy/design-system/commit/a9d72bdc3362f4abad9306d5c5d8f216b095c2a9))

# [4.45.0](https://github.com/Royal-Navy/design-system/compare/4.44.0...4.45.0) (2025-08-18)

### Features

- **DataGrid:** Add support for external row selection state ([e8738da](https://github.com/Royal-Navy/design-system/commit/e8738da3feff829c00cae565fa1b188f229d7c8b))

# [4.44.0](https://github.com/Royal-Navy/design-system/compare/4.43.1...4.44.0) (2025-08-14)

### Features

- **Select:** Accept custom Badge props ([78fe399](https://github.com/Royal-Navy/design-system/commit/78fe3995901cb8af1d63e6ba6aa7e2dce68c1c39))

## [4.43.1](https://github.com/Royal-Navy/design-system/compare/4.43.0...4.43.1) (2025-08-04)

### Bug Fixes

- **DataGrid:** Make sorting arrows externally consistent ([df48cd7](https://github.com/Royal-Navy/design-system/commit/df48cd785c8f3e4c16c10758762dbbd62d0c458c))

# [4.43.0](https://github.com/Royal-Navy/design-system/compare/4.42.0...4.43.0) (2025-07-29)

### Features

- **RowsPerPage:** Update page sizes ([4a283d4](https://github.com/Royal-Navy/design-system/commit/4a283d4e7cca136a45a5c2cd9701950e3cddd16e))

# [4.42.0](https://github.com/Royal-Navy/design-system/compare/4.41.0...4.42.0) (2025-06-12)

### Features

- **DatePicker:** Add inline clear button ([98e9658](https://github.com/Royal-Navy/design-system/commit/98e9658703f7a3024a50294d176f5421b18d9561))

# [4.41.0](https://github.com/Royal-Navy/design-system/compare/4.40.0...4.41.0) (2025-06-10)

### Features

- **RowsPerPage:** Add optional "Showing X to Y of Z" display ([1dd4578](https://github.com/Royal-Navy/design-system/commit/1dd45789187b1af2c26f5b9503254603c7aa757e))

# [4.40.0](https://github.com/Royal-Navy/design-system/compare/4.39.2...4.40.0) (2025-05-30)

### Features

- **Select:** Enable vertical positioning for Select ([89eac17](https://github.com/Royal-Navy/design-system/commit/89eac17f6ca6e48dec4f1c90ebb90845c0ab9d54))

## [4.39.2](https://github.com/Royal-Navy/design-system/compare/4.39.1...4.39.2) (2025-05-20)

### Bug Fixes

- **Sidebar:** Adjust user menu popover position and layout ([e11153b](https://github.com/Royal-Navy/design-system/commit/e11153bc2e877a75ca25e8ef92c64e25befaf6d1))

## [4.39.1](https://github.com/Royal-Navy/design-system/compare/4.39.0...4.39.1) (2025-05-19)

**Note:** Version bump only for package royal-navy-design-system

# [4.39.0](https://github.com/Royal-Navy/design-system/compare/4.38.0...4.39.0) (2025-05-09)

### Features

- **Button:** Add showLoadingText prop to display text in loading state ([035d245](https://github.com/Royal-Navy/design-system/commit/035d245d8d54297e0a0d61f03992290641f02761))

# [4.38.0](https://github.com/Royal-Navy/design-system/compare/4.37.0...4.38.0) (2025-05-06)

### Features

- **DataGrid:** Add footerLeftSlot supporting arbitrary JSX ([ba7e3ac](https://github.com/Royal-Navy/design-system/commit/ba7e3ac53c5894ed73048baf35928c2119ea257d))

# [4.37.0](https://github.com/Royal-Navy/design-system/compare/4.36.0...4.37.0) (2025-05-02)

### Bug Fixes

- **DataGrid:** Preserve existing column sizing behaviour ([a2f0eac](https://github.com/Royal-Navy/design-system/commit/a2f0eacd62bc21b6bdabcfe561f582c5dfdbbd68))

### Features

- **DataGrid:** Scroll contents within the grid by default ([97575e7](https://github.com/Royal-Navy/design-system/commit/97575e769433709bf6f3d38b14e7697b1fec62d3))
- **TabSet:** Add isFullHeight support to component ([41d6284](https://github.com/Royal-Navy/design-system/commit/41d6284ed991abb88c7c9687aeffff9701fe859d))

# [4.36.0](https://github.com/Royal-Navy/design-system/compare/4.35.0...4.36.0) (2025-05-01)

### Features

- **TabSet:** Add an optional hasOverflow prop ([712715f](https://github.com/Royal-Navy/design-system/commit/712715f82b0604d52ac68ffa802d6fa352580a9c))

# [4.35.0](https://github.com/Royal-Navy/design-system/compare/4.34.2...4.35.0) (2025-04-28)

### Bug Fixes

- **Pagination:** Allow initialPage to be updated externally ([93e957e](https://github.com/Royal-Navy/design-system/commit/93e957efdfcde9c6b545bc207dcffc9eeb163c94))

### Features

- **DataGrid:** Integrate RowsPerPage ([a368674](https://github.com/Royal-Navy/design-system/commit/a368674099ebdd0f2640d3e4b121ef567ca24df4))
- **RowsPerPage:** Add basic component ([1d58b80](https://github.com/Royal-Navy/design-system/commit/1d58b8017f51fd9e5e8e827a7c0b9f8bcaa4dff8))

## [4.34.2](https://github.com/Royal-Navy/design-system/compare/4.34.1...4.34.2) (2025-04-28)

### Bug Fixes

- **Sidebar:** Prevent isActive prop leaking to DOM elements ([420feee](https://github.com/Royal-Navy/design-system/commit/420feee812940d50f0fe7f47582d6e43a3668b49))

## [4.34.1](https://github.com/Royal-Navy/design-system/compare/4.34.0...4.34.1) (2025-04-25)

### Bug Fixes

- **SideBar:** Prevent isOpen prop leaking to DOM element ([1c586c4](https://github.com/Royal-Navy/design-system/commit/1c586c4b96c04364acc1ccd88a2bc83bcf405a4f))

# [4.34.0](https://github.com/Royal-Navy/design-system/compare/4.33.0...4.34.0) (2025-04-18)

### Bug Fixes

- **ProgressBar:** Make progress percentage text legible when disabled ([38f5e29](https://github.com/Royal-Navy/design-system/commit/38f5e292da1a7ac4337f48931b214af749c32e5f))

### Features

- **ProgressBar:** Add new progress bar component ([1d2f9fc](https://github.com/Royal-Navy/design-system/commit/1d2f9fc329b7a61fb97a0de56f1be60b8bdcbcb2))
- **ProgressBar:** Add percentage text to display ([8597c48](https://github.com/Royal-Navy/design-system/commit/8597c48b65ad4ee379944bcf56f69c497f23bc2f))

# [4.33.0](https://github.com/Royal-Navy/design-system/compare/4.32.0...4.33.0) (2025-04-17)

### Features

- **DataGrid:** Add isLoading prop for handling async ([2632c3b](https://github.com/Royal-Navy/design-system/commit/2632c3bf6240fe99c27d4bdd9269743395cb621d))
- **DataGrid:** Add support for manual (server-side) pagination ([8cfd4f0](https://github.com/Royal-Navy/design-system/commit/8cfd4f0b4e9ff51ed7605d98bfcda806382b9244))

# [4.32.0](https://github.com/Royal-Navy/design-system/compare/4.31.1...4.32.0) (2025-03-28)

### Features

- **Masthead:** Show version in badge ([5b241cc](https://github.com/Royal-Navy/design-system/commit/5b241cc9a44ac7b32175958a42086a30d0c79b2d))

## [4.31.1](https://github.com/Royal-Navy/design-system/compare/4.31.0...4.31.1) (2025-03-26)

### Bug Fixes

- **PhaseBanner:** Adjust spacing and default text ([d83b8c5](https://github.com/Royal-Navy/design-system/commit/d83b8c5cc6c9e72b3b9612816f4aa75efebc4200))

# [4.31.0](https://github.com/Royal-Navy/design-system/compare/4.30.4...4.31.0) (2025-03-25)

### Features

- **ClassificationBanner:** Update secret messaging ([2f6ebe3](https://github.com/Royal-Navy/design-system/commit/2f6ebe31cffb2addcbf742587dbaa9aafcab22e6))

## [4.30.4](https://github.com/Royal-Navy/design-system/compare/4.30.3...4.30.4) (2025-03-13)

**Note:** Version bump only for package royal-navy-design-system

## [4.30.3](https://github.com/Royal-Navy/design-system/compare/4.30.2...4.30.3) (2025-03-12)

**Note:** Version bump only for package royal-navy-design-system

## [4.30.2](https://github.com/Royal-Navy/design-system/compare/4.30.1...4.30.2) (2025-02-28)

**Note:** Version bump only for package royal-navy-design-system

## [4.30.1](https://github.com/Royal-Navy/design-system/compare/4.30.0...4.30.1) (2025-02-27)

**Note:** Version bump only for package royal-navy-design-system

# [4.30.0](https://github.com/Royal-Navy/design-system/compare/4.29.0...4.30.0) (2025-02-26)

### Features

- **Select:** Set className on root element ([5822156](https://github.com/Royal-Navy/design-system/commit/58221565642b274aa943e6a19c65ce9b77f2133c))

# [4.29.0](https://github.com/Royal-Navy/design-system/compare/4.28.0...4.29.0) (2025-02-17)

### Features

- **DatePicker:** Set aria-invalid attribute ([e41d4b3](https://github.com/Royal-Navy/design-system/commit/e41d4b3a2da7e3fb8b8ffa7ad257e872203b2000))

# [4.28.0](https://github.com/Royal-Navy/design-system/compare/4.27.1...4.28.0) (2025-02-07)

### Features

- **Text:** Deprecate TextE in favour of Text ([2177b8f](https://github.com/Royal-Navy/design-system/commit/2177b8f74562ec8029417f04ab20098797b18125))

## [4.27.1](https://github.com/Royal-Navy/design-system/compare/4.27.0...4.27.1) (2024-12-23)

### Bug Fixes

- **FloatingBox:** Move setting of refs ([a093355](https://github.com/Royal-Navy/design-system/commit/a0933553bb673e2d6926c6a336e43db125a82217))

# [4.27.0](https://github.com/Royal-Navy/design-system/compare/4.26.0...4.27.0) (2024-12-06)

### Features

- **DataGrid:** Add support for manual (server-side) sorting ([5204cbc](https://github.com/Royal-Navy/design-system/commit/5204cbc7edadcce2ffad13276175e9770fb1a06e))

# [4.26.0](https://github.com/Royal-Navy/design-system/compare/4.25.3...4.26.0) (2024-11-26)

### Bug Fixes

- **Toast:** Adjust styling to reduce click area ([71189d8](https://github.com/Royal-Navy/design-system/commit/71189d8ecc1a958231de0b6fc7681597ae280d64))

### Features

- **Toast:** Expose dismissToast function ([fb6d0ab](https://github.com/Royal-Navy/design-system/commit/fb6d0abe35d510c26348e1daa616ae3a516b330f))

## [4.25.3](https://github.com/Royal-Navy/design-system/compare/4.25.2...4.25.3) (2024-11-25)

### Bug Fixes

- **DatePicker:** Fix compatibility with strict mode ([b5c1b3f](https://github.com/Royal-Navy/design-system/commit/b5c1b3f8ed2321facac027c52e8d6c0b4c90649f))
- **DatePicker:** Update focus-trap-react to fix findDOMNode warnings ([6b64f8c](https://github.com/Royal-Navy/design-system/commit/6b64f8c4b87ecce695ed391d06f5d8e226669c78))

## [4.25.2](https://github.com/Royal-Navy/design-system/compare/4.25.1...4.25.2) (2024-11-22)

### Bug Fixes

- **DismissibleBanner:** Adjust Checkbox alignment ([e1416a0](https://github.com/Royal-Navy/design-system/commit/e1416a0e7b95e1484e4f325c10d3429420585d80))

## [4.25.1](https://github.com/Royal-Navy/design-system/compare/4.25.0...4.25.1) (2024-11-11)

**Note:** Version bump only for package royal-navy-design-system

# [4.25.0](https://github.com/Royal-Navy/design-system/compare/4.24.0...4.25.0) (2024-11-07)

### Features

- **DatePicker:** Enhance with Year Month selection ([c45c3b9](https://github.com/Royal-Navy/design-system/commit/c45c3b9176ca25d973205b144b7531b7cbfb9862))
- **Text:** Allow arbitrary props ([396fafe](https://github.com/Royal-Navy/design-system/commit/396fafe5d833d20ef32c95c53cdfe3f9250490ab))

# [4.24.0](https://github.com/Royal-Navy/design-system/compare/4.23.8...4.24.0) (2024-11-06)

### Features

- **DatePicker:** Add jumpToToday prop and story ([58dbbf7](https://github.com/Royal-Navy/design-system/commit/58dbbf746d4ab3cfa0eab40b94dd1b82d8022a75))
- **DatePicker:** Upgrade react-day-picker to 8.10.1 ([1f79efa](https://github.com/Royal-Navy/design-system/commit/1f79efa16f2528ec1974f28e2b1095fb3e6ba6f2))
- **DatePicker:** Upgrade react-day-picker to 8.3.1 ([0b791b1](https://github.com/Royal-Navy/design-system/commit/0b791b1546696ea1f96010ca25ce8d616cbe6bbc))

## [4.23.8](https://github.com/Royal-Navy/design-system/compare/4.23.7...4.23.8) (2024-11-04)

### Bug Fixes

- **Exports:** Set exports property in package.json for ESM packages ([2645688](https://github.com/Royal-Navy/design-system/commit/26456885ec584a0fa3f66b8cd7ee6a1424debf60))

## [4.23.7](https://github.com/Royal-Navy/design-system/compare/4.23.6...4.23.7) (2024-11-04)

**Note:** Version bump only for package royal-navy-design-system

## [4.23.6](https://github.com/Royal-Navy/design-system/compare/4.23.5...4.23.6) (2024-10-16)

### Bug Fixes

- **Masthead:** Correctly support form as a link ([0ce3e29](https://github.com/Royal-Navy/design-system/commit/0ce3e291d1fbf2f7b87395ee692b08285adb9ae6))
- **Select:** Ensure that menu toggles correctly ([86d2c44](https://github.com/Royal-Navy/design-system/commit/86d2c4426c40fa64297668aa640c7e51d09da3fb))
- **TabNav:** Expand click area to full tab ([23e201f](https://github.com/Royal-Navy/design-system/commit/23e201f160cc455ce2e3fc60be76310fbc04841d))

## [4.23.5](https://github.com/Royal-Navy/design-system/compare/4.23.4...4.23.5) (2024-10-14)

**Note:** Version bump only for package royal-navy-design-system

## [4.23.4](https://github.com/Royal-Navy/design-system/compare/4.23.3...4.23.4) (2024-10-11)

### Bug Fixes

- **Toast:** Use unique IDs when multiple toasts shown ([42f3028](https://github.com/Royal-Navy/design-system/commit/42f30282037d77933d82de952a45ab2d60b24e24))

## [4.23.3](https://github.com/Royal-Navy/design-system/compare/4.23.2...4.23.3) (2024-10-02)

### Bug Fixes

- **Toast:** Add JSX type ([1545155](https://github.com/Royal-Navy/design-system/commit/15451555cdc41226e4d86bb337d6c9fe1b6fff9d))

## [4.23.2](https://github.com/Royal-Navy/design-system/compare/4.23.1...4.23.2) (2024-10-02)

### Bug Fixes

- **Toast:** Allow setting of all props ([8666ac5](https://github.com/Royal-Navy/design-system/commit/8666ac58957a9fb9f8abc128138ea1f7cecd303d))

## [4.23.1](https://github.com/Royal-Navy/design-system/compare/4.23.0...4.23.1) (2024-10-01)

**Note:** Version bump only for package royal-navy-design-system

# [4.23.0](https://github.com/Royal-Navy/design-system/compare/4.22.1...4.23.0) (2024-09-27)

### Features

- **Dialog:** Handle async action ([1c22cf8](https://github.com/Royal-Navy/design-system/commit/1c22cf83161f345693e4d2d5efb7fbaaacab502f))
- **TextInput:** Add autoComplete prop ([a7f21bd](https://github.com/Royal-Navy/design-system/commit/a7f21bd739af20205067523b2deb51f5721aefe8))

## [4.22.1](https://github.com/Royal-Navy/design-system/compare/4.22.0...4.22.1) (2024-09-27)

**Note:** Version bump only for package royal-navy-design-system

# [4.22.0](https://github.com/Royal-Navy/design-system/compare/4.21.2...4.22.0) (2024-09-19)

### Features

- **Masthead:** Add slot for custom client jsx ([#3888](https://github.com/Royal-Navy/design-system/issues/3888)) ([376b147](https://github.com/Royal-Navy/design-system/commit/376b147017f085f63348c8237d7d0ead918f2b98))

## [4.21.2](https://github.com/Royal-Navy/design-system/compare/4.21.1...4.21.2) (2024-09-18)

### Bug Fixes

- **Group:** Adjust align prop default value ([5e95748](https://github.com/Royal-Navy/design-system/commit/5e957486d9ca97f4e029a0067a66fc7e3d3e6099))

## [4.21.1](https://github.com/Royal-Navy/design-system/compare/4.21.0...4.21.1) (2024-09-17)

### Bug Fixes

- **Alert:** Prevent constained text with hideDismiss ([2ad5ab8](https://github.com/Royal-Navy/design-system/commit/2ad5ab8c3d6416927a2afa0e6b0e721f0219b669))

# [4.21.0](https://github.com/Royal-Navy/design-system/compare/4.20.1...4.21.0) (2024-09-11)

### Features

- **Alert:** Add ability to hide Dismiss button ([231a8ed](https://github.com/Royal-Navy/design-system/commit/231a8ed0ac492be2892100c3a4db00f85cdc00ef))
- **Alert:** Add hidden border variant ([28ba144](https://github.com/Royal-Navy/design-system/commit/28ba144b0057d4d625297860e91ca6f60b6b574e))

## [4.20.1](https://github.com/Royal-Navy/design-system/compare/4.20.0...4.20.1) (2024-09-05)

### Bug Fixes

- **DataGrid:** Handle multiple fullSpanColumn cols ([e35bac1](https://github.com/Royal-Navy/design-system/commit/e35bac1345df023dbd68bab6ad4ddb6b171c9fdd))

# [4.20.0](https://github.com/Royal-Navy/design-system/compare/4.19.1...4.20.0) (2024-09-05)

### Features

- **DataGrid:** Add basic column filtering ([db593db](https://github.com/Royal-Navy/design-system/commit/db593db21d1af3ee7f3041101d5e7514ef39c22d))
- **DataGrid:** Add onColumnFiltersChange handler ([adeb2eb](https://github.com/Royal-Navy/design-system/commit/adeb2eb9c7d48b76ea963b4b4ab4998a6e152b6f))

## [4.19.1](https://github.com/Royal-Navy/design-system/compare/4.19.0...4.19.1) (2024-09-04)

**Note:** Version bump only for package royal-navy-design-system

# [4.19.0](https://github.com/Royal-Navy/design-system/compare/4.18.0...4.19.0) (2024-09-04)

### Features

- **DataGrid:** Implement full span columns ([9677af6](https://github.com/Royal-Navy/design-system/commit/9677af647ae78b2a8f91738866f189f3a8b6c82b))

# [4.18.0](https://github.com/Royal-Navy/design-system/compare/4.17.1...4.18.0) (2024-09-02)

### Features

- **Text:** Create experimental Text component for displaying text content ([#3857](https://github.com/Royal-Navy/design-system/issues/3857)) ([aebb910](https://github.com/Royal-Navy/design-system/commit/aebb910f7ea77da87b29fc58a59a696f8a0dda4b))

## [4.17.1](https://github.com/Royal-Navy/design-system/compare/4.17.0...4.17.1) (2024-08-20)

### Bug Fixes

- **Group:** Use flexbox styles for growing group child elements ([#3863](https://github.com/Royal-Navy/design-system/issues/3863)) ([889b914](https://github.com/Royal-Navy/design-system/commit/889b9140fef2f610fb34a5d2d2fed9d592c63f2c))

# [4.17.0](https://github.com/Royal-Navy/design-system/compare/4.16.0...4.17.0) (2024-08-09)

### Bug Fixes

- **Modal:** Remove rogue text-shadow ([24553d9](https://github.com/Royal-Navy/design-system/commit/24553d9190f85ef544fc62c41eeb3034aa1d95c4))

### Features

- **Group:** Implement layout utility component ([1850416](https://github.com/Royal-Navy/design-system/commit/185041601ca6f6db4c4c0d9e60fa7aed149c0d53))
- **Stack:** Implement layout utility component ([9874d1d](https://github.com/Royal-Navy/design-system/commit/9874d1ded4d10e62726d8fab4bd7a8bac8889a6f))

# [4.16.0](https://github.com/Royal-Navy/design-system/compare/4.15.3...4.16.0) (2024-08-07)

### Bug Fixes

- **Timeline:** Added title prop to timeline component ([#3848](https://github.com/Royal-Navy/design-system/issues/3848)) ([663fdc9](https://github.com/Royal-Navy/design-system/commit/663fdc990daeada4610056dce219246def455b18))

### Features

- **Sidebar:** Display overlay when Sidebar is open ([#3844](https://github.com/Royal-Navy/design-system/issues/3844)) ([52b1392](https://github.com/Royal-Navy/design-system/commit/52b1392bebc7df791e72eff5e9a17ececc322e29))

## [4.15.3](https://github.com/Royal-Navy/design-system/compare/4.15.2...4.15.3) (2024-08-05)

**Note:** Version bump only for package royal-navy-design-system

## [4.15.2](https://github.com/Royal-Navy/design-system/compare/4.15.1...4.15.2) (2024-07-24)

### Bug Fixes

- **Sidebar:** Sidebar now overlays page content ([#3837](https://github.com/Royal-Navy/design-system/issues/3837)) ([3ab2bdc](https://github.com/Royal-Navy/design-system/commit/3ab2bdc213e31ac64592cec3b97d9bd4012c80a7))

## [4.15.1](https://github.com/Royal-Navy/design-system/compare/4.15.0...4.15.1) (2024-07-18)

**Note:** Version bump only for package royal-navy-design-system

# [4.15.0](https://github.com/Royal-Navy/design-system/compare/4.14.1...4.15.0) (2024-07-05)

### Features

- **DesignTokens:** Generate and expose CSS vars ([aa27ff4](https://github.com/Royal-Navy/design-system/commit/aa27ff476432cb2cf74479415e584442eee8a9ef))

## [4.14.1](https://github.com/Royal-Navy/design-system/compare/4.14.0...4.14.1) (2024-06-28)

### Bug Fixes

- **ProgressIndicator:** Positioning was missing transform ([#3834](https://github.com/Royal-Navy/design-system/issues/3834)) ([ffed07e](https://github.com/Royal-Navy/design-system/commit/ffed07e2e655d8c82cf83ad1e9a8b40e8b0a61ae))

# [4.14.0](https://github.com/Royal-Navy/design-system/compare/4.13.2...4.14.0) (2024-06-28)

### Features

- **DatePicker:** Created jump to today button ([#3828](https://github.com/Royal-Navy/design-system/issues/3828)) ([fb46f82](https://github.com/Royal-Navy/design-system/commit/fb46f82bc39833ecd85f1ca3b8778e9c81f8a186))

## [4.13.2](https://github.com/Royal-Navy/design-system/compare/4.13.1...4.13.2) (2024-06-27)

**Note:** Version bump only for package royal-navy-design-system

## [4.13.1](https://github.com/Royal-Navy/design-system/compare/4.13.0...4.13.1) (2024-06-26)

**Note:** Version bump only for package royal-navy-design-system

# [4.13.0](https://github.com/Royal-Navy/design-system/compare/4.12.1...4.13.0) (2024-06-13)

### Features

- **Button:** No container button variant ([#3823](https://github.com/Royal-Navy/design-system/issues/3823)) ([a221894](https://github.com/Royal-Navy/design-system/commit/a221894c132fce05abe5f1b5d4ee7350553cd742))

## [4.12.1](https://github.com/Royal-Navy/design-system/compare/4.12.0...4.12.1) (2024-06-10)

**Note:** Version bump only for package royal-navy-design-system

# [4.12.0](https://github.com/Royal-Navy/design-system/compare/4.11.2...4.12.0) (2024-06-05)

### Bug Fixes

- **DataGrid:** Resolve issue with column sizing ([582305b](https://github.com/Royal-Navy/design-system/commit/582305b817b9c9515e13f0b436a78d75581aabe6))
- **SearchBar:** Fixed searchbar obscuring text ([#3815](https://github.com/Royal-Navy/design-system/issues/3815)) ([437b14d](https://github.com/Royal-Navy/design-system/commit/437b14d98ca2c175780d92a8bc3b5d2b403ad11d))

### Features

- **DataGrid:** Add pagination ([08fcf5b](https://github.com/Royal-Navy/design-system/commit/08fcf5b00ab128982726dfa2773c0a0a7d532a0f))

## [4.11.2](https://github.com/Royal-Navy/design-system/compare/4.11.1...4.11.2) (2024-06-03)

**Note:** Version bump only for package royal-navy-design-system

## [4.11.1](https://github.com/Royal-Navy/design-system/compare/4.11.0...4.11.1) (2024-05-29)

**Note:** Version bump only for package royal-navy-design-system

# [4.11.0](https://github.com/Royal-Navy/design-system/compare/4.10.0...4.11.0) (2024-05-27)

### Features

- **Button:** Update button styles ([#3804](https://github.com/Royal-Navy/design-system/issues/3804)) ([b4496b5](https://github.com/Royal-Navy/design-system/commit/b4496b55910a973ba961f353fadb98c033bfd419))

# [4.10.0](https://github.com/Royal-Navy/design-system/compare/4.9.1...4.10.0) (2024-05-23)

### Features

- **DataGrid:** Add expandable sub rows ([69ce8fe](https://github.com/Royal-Navy/design-system/commit/69ce8fe889ca94278842bc23e0ed8a47b0023b1b))
- **DataGrid:** Add onExpandedChange handler ([487c8f1](https://github.com/Royal-Navy/design-system/commit/487c8f1713018d9e43ca1915983ea45df01b299a))

## [4.9.1](https://github.com/Royal-Navy/design-system/compare/4.9.0...4.9.1) (2024-05-22)

**Note:** Version bump only for package royal-navy-design-system

# [4.9.0](https://github.com/Royal-Navy/design-system/compare/4.8.1...4.9.0) (2024-05-21)

### Features

- **DataGrid:** Add column grouping ([c443f69](https://github.com/Royal-Navy/design-system/commit/c443f6902ff2e238ac11c855a437f0ed4ae50775))
- **DataGrid:** Update hover and selection state colours ([8dcce95](https://github.com/Royal-Navy/design-system/commit/8dcce9532c1724f2b266d8f80546d75b7c5deb97))

## [4.8.1](https://github.com/Royal-Navy/design-system/compare/4.8.0...4.8.1) (2024-05-20)

**Note:** Version bump only for package royal-navy-design-system

# [4.8.0](https://github.com/Royal-Navy/design-system/compare/4.7.2...4.8.0) (2024-05-17)

### Bug Fixes

- **TextInput:** Focus on input when adornments are clicked ([#3800](https://github.com/Royal-Navy/design-system/issues/3800)) ([aa23102](https://github.com/Royal-Navy/design-system/commit/aa2310266bc4e08b24331f493570e230d107ac8a))

### Features

- **DataGrid:** Update styling inline with new designs ([9fd3fed](https://github.com/Royal-Navy/design-system/commit/9fd3fed34df3fa528e1116c2b84aa1685e55f108))

## [4.7.2](https://github.com/Royal-Navy/design-system/compare/4.7.1...4.7.2) (2024-05-15)

**Note:** Version bump only for package royal-navy-design-system

## [4.7.1](https://github.com/Royal-Navy/design-system/compare/4.7.0...4.7.1) (2024-05-10)

### Bug Fixes

- **Components:** Update typings path ([#3791](https://github.com/Royal-Navy/design-system/issues/3791)) ([0ab3758](https://github.com/Royal-Navy/design-system/commit/0ab3758b9f37455a0875667379d91dd4ff998df2))

# [4.7.0](https://github.com/Royal-Navy/design-system/compare/4.6.0...4.7.0) (2024-05-10)

### Features

- **ClassificationBar:** Create new component ([ae088d2](https://github.com/Royal-Navy/design-system/commit/ae088d2ba522b97f68072a37ac4f2b3d0167f6f3))

# [4.6.0](https://github.com/Royal-Navy/design-system/compare/4.5.5...4.6.0) (2024-05-08)

### Bug Fixes

- **Drawer:** Align close button styling with Modal ([e1f8915](https://github.com/Royal-Navy/design-system/commit/e1f8915a2e514e0e80316688db93946c70bd649c))
- **Modal:** Adjust close button styling and use icon ([9d6dc3d](https://github.com/Royal-Navy/design-system/commit/9d6dc3d08cf2ecf0fb29e095cf8fc75aead7a035))
- **Modal:** Apply focus trap and expose imperative handle ([555434a](https://github.com/Royal-Navy/design-system/commit/555434ae4f9b28ab9ca0ef169b160b3fe03ef941))
- **Modal:** Resolve some a11y violations ([a0bc597](https://github.com/Royal-Navy/design-system/commit/a0bc59724b5ab8809d20c48c25d794f5a7d10e8e))

### Features

- **ButtonGroup:** Mark as deprecated ([ec94e59](https://github.com/Royal-Navy/design-system/commit/ec94e59ca51e07c81501662a87f1b2747425a824))
- **Dialog:** Apply forwardedRef to underlying Modal ([7ea8504](https://github.com/Royal-Navy/design-system/commit/7ea850426c2fa7e153b8b55b45bb67f27e5a7919))

## [4.5.5](https://github.com/Royal-Navy/design-system/compare/4.5.4...4.5.5) (2024-05-08)

### Bug Fixes

- **Shadows:** Remove unused level 4 shadow ([#3784](https://github.com/Royal-Navy/design-system/issues/3784)) ([494fa76](https://github.com/Royal-Navy/design-system/commit/494fa7688071e420ff02ebf1fe59dfc1424762e8))

## [4.5.4](https://github.com/Royal-Navy/design-system/compare/4.5.3...4.5.4) (2024-05-06)

**Note:** Version bump only for package royal-navy-design-system

## [4.5.3](https://github.com/Royal-Navy/design-system/compare/4.5.2...4.5.3) (2024-05-02)

### Bug Fixes

- **Checkbox:** Adjust styling for no label variant ([1f79169](https://github.com/Royal-Navy/design-system/commit/1f79169818c330494ce57d98648f7a818baea4c3))
- **ProgressIndicator:** Use CSS instead of inline transform-origin ([e7c32a2](https://github.com/Royal-Navy/design-system/commit/e7c32a273800448a83961430decf5867066347be))

## [4.5.2](https://github.com/Royal-Navy/design-system/compare/4.5.1...4.5.2) (2024-05-01)

**Note:** Version bump only for package royal-navy-design-system

## [4.5.1](https://github.com/Royal-Navy/design-system/compare/4.5.0...4.5.1) (2024-04-19)

**Note:** Version bump only for package royal-navy-design-system

# [4.5.0](https://github.com/Royal-Navy/design-system/compare/4.4.0...4.5.0) (2024-04-18)

### Bug Fixes

- **PhaseBanner:** Wrap text to the right of the phase badge ([#3754](https://github.com/Royal-Navy/design-system/issues/3754)) ([4f011f1](https://github.com/Royal-Navy/design-system/commit/4f011f1cadb0f712dd455145cdb7b847b74de032))

### Features

- **DataGrid:** Add ability to specify column alignments ([75e1673](https://github.com/Royal-Navy/design-system/commit/75e167315d0e6271a83aa49830f6cbd510d15377))
- **DataGrid:** Add base implementation ([19bac79](https://github.com/Royal-Navy/design-system/commit/19bac79f36fcef20a35d6c0b8520065538e0cc7f))

# [4.4.0](https://github.com/Royal-Navy/design-system/compare/4.3.0...4.4.0) (2024-04-12)

### Features

- **MastHead:** Add inline nav for masthead ([#3744](https://github.com/Royal-Navy/design-system/issues/3744)) ([44a061b](https://github.com/Royal-Navy/design-system/commit/44a061b50ff1bc1f3133289458ff534c990a2a0e))

# [4.3.0](https://github.com/Royal-Navy/design-system/compare/4.2.0...4.3.0) (2024-04-10)

### Features

- **Components:** Upgrade storybook ([#3748](https://github.com/Royal-Navy/design-system/issues/3748)) ([083696e](https://github.com/Royal-Navy/design-system/commit/083696eea26b1c8ffc32716e2803bc09039d717b))

# [4.2.0](https://github.com/Royal-Navy/design-system/compare/4.1.0...4.2.0) (2024-04-04)

### Bug Fixes

- **List:** Allow arbitrary contents in List Item ([#3741](https://github.com/Royal-Navy/design-system/issues/3741)) ([c6d3cc8](https://github.com/Royal-Navy/design-system/commit/c6d3cc854c5345b6e419bb03a3e9c39350de3da3))

### Features

- **Alert:** Allow arbitrary content in Alert ([f987645](https://github.com/Royal-Navy/design-system/commit/f98764521f4d98284a76dca94f24d328c93bdcce))

# [4.1.0](https://github.com/Royal-Navy/design-system/compare/4.0.2...4.1.0) (2024-03-25)

### Bug Fixes

- **SectionDivider:** Correctly apply supplied className prop ([11bb270](https://github.com/Royal-Navy/design-system/commit/11bb270785aaec8050879f32e9bd2b78da1cdaaf))

### Features

- **Masthead:** Remove vertical seperator ([d304190](https://github.com/Royal-Navy/design-system/commit/d30419093008cf568fad693b4f9fa4490cbe3304))

## [4.0.2](https://github.com/Royal-Navy/design-system/compare/4.0.1...4.0.2) (2024-03-14)

### Bug Fixes

- **ReactComponentLibrary:** Update logo in Masthead ([0b1a832](https://github.com/Royal-Navy/design-system/commit/0b1a832b2f814b0e0d8a4da8b64db4ad3e8927b8))

## [4.0.1](https://github.com/Royal-Navy/design-system/compare/4.0.0...4.0.1) (2024-02-23)

### Bug Fixes

- **Toast:** Adjust zIndex overlay styles ([e2cd6a7](https://github.com/Royal-Navy/design-system/commit/e2cd6a76ec775f29f920572569a53a8e26186329))

# [4.0.0](https://github.com/Royal-Navy/design-system/compare/3.15.0...4.0.0) (2024-02-16)

### Bug Fixes

- **Logger:** Rename MODDS references to RNDS ([345c394](https://github.com/Royal-Navy/design-system/commit/345c394e72840f344d336f5669475467753b9fb0))
- **ReactComponentLibrary:** Mark some props as transient or drop ([c78fd08](https://github.com/Royal-Navy/design-system/commit/c78fd082d61cac0585e38937dbed6378009c7419))
- **Timeline:** Correctly mark prop as transient ([ab500aa](https://github.com/Royal-Navy/design-system/commit/ab500aae1b72c99e737c44d669401cbdce8e2178))

### Features

- **ReactComponentLibrary:** Upgrade React and ReactDOM to 18 ([732b652](https://github.com/Royal-Navy/design-system/commit/732b6522e9dde806a00eb86a735570746937ca57))
- **StyledComponents:** Upgrade to 6.1.8 ([9e34a97](https://github.com/Royal-Navy/design-system/commit/9e34a974e25c85cd5c9a096f2151d794052401eb))
- **Toast:** Remove reliance on defunct library ([e1d5a00](https://github.com/Royal-Navy/design-system/commit/e1d5a000ac504fc98fca5fa21189740337ab788b))

### BREAKING CHANGES

- **ReactComponentLibrary:** Downstream consumers will need to upgrade React and ReactDOM from this point forward.

# [3.15.0](https://github.com/Royal-Navy/design-system/compare/3.14.2...3.15.0) (2024-02-06)

### Bug Fixes

- **Popover:** Avoid timeout usage for a 0 closeDelay ([d275897](https://github.com/Royal-Navy/design-system/commit/d275897804bc9c009e4f414dcd85e015ad47bba8))

### Features

- **Table:** Add onRowClick event ([253f95b](https://github.com/Royal-Navy/design-system/commit/253f95ba84457a05aad9b63dd0b0b75eda92b1d3))

## [3.14.2](https://github.com/Royal-Navy/design-system/compare/3.14.1...3.14.2) (2024-01-24)

### Bug Fixes

- **Popover:** Prevent pending timer being cleared early ([2feb948](https://github.com/Royal-Navy/design-system/commit/2feb9482aac265bfe2612a8c167a383033033ffa))

## [3.14.1](https://github.com/Royal-Navy/design-system/compare/3.14.0...3.14.1) (2023-12-20)

### Bug Fixes

- **Popover:** Respect existing callbacks ([d23fa25](https://github.com/Royal-Navy/design-system/commit/d23fa25872590d6fbe9277918aca236a90e71e31))

# [3.14.0](https://github.com/Royal-Navy/design-system/compare/3.13.18...3.14.0) (2023-12-18)

### Features

- **Dialog:** Enhance to support rich description content ([245b325](https://github.com/Royal-Navy/design-system/commit/245b32514cda34ac21039a6e30ef6b766f5a9bc6))

## [3.13.18](https://github.com/Royal-Navy/design-system/compare/3.13.17...3.13.18) (2023-12-05)

**Note:** Version bump only for package royal-navy-design-system

## [3.13.17](https://github.com/Royal-Navy/design-system/compare/3.13.16...3.13.17) (2023-12-01)

**Note:** Version bump only for package moduk-design-system

## [3.13.16](https://github.com/Royal-Navy/design-system/compare/3.13.15...3.13.16) (2023-05-03)

**Note:** Version bump only for package moduk-design-system

## [3.13.15](https://github.com/Royal-Navy/design-system/compare/3.13.14...3.13.15) (2023-04-13)

**Note:** Version bump only for package moduk-design-system

## [3.13.14](https://github.com/Royal-Navy/design-system/compare/3.13.13...3.13.14) (2023-03-29)

**Note:** Version bump only for package moduk-design-system

## [3.13.13](https://github.com/Royal-Navy/design-system/compare/3.13.12...3.13.13) (2023-03-28)

### Bug Fixes

- **Timeline:** Fix issue with the timeline when updating the `endDate` ([cd867a7](https://github.com/Royal-Navy/design-system/commit/cd867a7b46da1ce2e8b0531818c4f0873959655b))

## [3.13.12](https://github.com/Royal-Navy/design-system/compare/3.13.11...3.13.12) (2023-01-31)

**Note:** Version bump only for package moduk-design-system

## [3.13.11](https://github.com/Royal-Navy/design-system/compare/3.13.10...3.13.11) (2023-01-17)

### Bug Fixes

- **Autocomplete:** Fix <strong/> on empty string ([bd2ac72](https://github.com/Royal-Navy/design-system/commit/bd2ac72682f38b9d6873ceea1c2bad0b596da99a))

## [3.13.10](https://github.com/Royal-Navy/design-system/compare/3.13.9...3.13.10) (2023-01-11)

**Note:** Version bump only for package moduk-design-system

## [3.13.9](https://github.com/Royal-Navy/design-system/compare/3.13.8...3.13.9) (2023-01-05)

### Bug Fixes

- **Fonts:** Correct vertical metrics in font files ([714f1aa](https://github.com/Royal-Navy/design-system/commit/714f1aa9541eabf908125c9878936649acf48ef2))
- **TextInput:** Improve text alignment ([f368d05](https://github.com/Royal-Navy/design-system/commit/f368d05a58e28d6e05353b331a2d007973d19d51))
- **Timeline:** Use visually hidden text for header rows ([2086d47](https://github.com/Royal-Navy/design-system/commit/2086d4794074a0e0dfe9a82489a359a066656ed5))

## [3.13.8](https://github.com/Royal-Navy/design-system/compare/3.13.7...3.13.8) (2023-01-04)

**Note:** Version bump only for package moduk-design-system

## [3.13.7](https://github.com/Royal-Navy/design-system/compare/3.13.6...3.13.7) (2022-12-12)

**Note:** Version bump only for package moduk-design-system

## [3.13.6](https://github.com/Royal-Navy/design-system/compare/3.13.5...3.13.6) (2022-11-07)

### Bug Fixes

- **Select:** Allow options to be disabled ([30e8d92](https://github.com/Royal-Navy/design-system/commit/30e8d927db2fd42796e9ba6ae3d2c1a9807808d7))

## [3.13.5](https://github.com/Royal-Navy/design-system/compare/3.13.4...3.13.5) (2022-11-02)

**Note:** Version bump only for package moduk-design-system

## [3.13.4](https://github.com/Royal-Navy/design-system/compare/3.13.3...3.13.4) (2022-10-20)

### Bug Fixes

- **Sidebar:** Add accessible names to sheets ([a8452c0](https://github.com/Royal-Navy/design-system/commit/a8452c0f492f597c905e37b39109ce3823e5435f))

## [3.13.3](https://github.com/Royal-Navy/design-system/compare/3.13.2...3.13.3) (2022-10-18)

**Note:** Version bump only for package moduk-design-system

## [3.13.2](https://github.com/Royal-Navy/design-system/compare/3.13.1...3.13.2) (2022-10-17)

### Bug Fixes

- **Masthead:** Resolve notifications accessibility problems ([274a2e1](https://github.com/Royal-Navy/design-system/commit/274a2e17a74181bbda8cb2157b91c3789768238f))
- **Masthead:** Resolve search bar accessibility problem ([653e65f](https://github.com/Royal-Navy/design-system/commit/653e65f2252d9c232a410d48b7d3db629d97ffd9))
- **Masthead:** Resolve user options accessibility problem ([4df9aba](https://github.com/Royal-Navy/design-system/commit/4df9abafb879f0717a78d682ac6628dbfbebb34c))

## [3.13.1](https://github.com/Royal-Navy/design-system/compare/3.13.0...3.13.1) (2022-10-12)

**Note:** Version bump only for package moduk-design-system

# [3.13.0](https://github.com/Royal-Navy/design-system/compare/3.12.18...3.13.0) (2022-10-11)

### Features

- **Deps:** Update eslint-plugin-jest ([827524e](https://github.com/Royal-Navy/design-system/commit/827524e0c057bb47100a55a952988d542276c542))

## [3.12.18](https://github.com/Royal-Navy/design-system/compare/3.12.17...3.12.18) (2022-10-07)

**Note:** Version bump only for package moduk-design-system

## [3.12.17](https://github.com/Royal-Navy/design-system/compare/3.12.16...3.12.17) (2022-10-04)

### Bug Fixes

- **Autocomplete:** Improve input overflow workaround in Firefox ([9785891](https://github.com/Royal-Navy/design-system/commit/978589141d32eebbdcf76f2ad6158e771fc28de6)), closes [#3470](https://github.com/Royal-Navy/design-system/issues/3470)

## [3.12.16](https://github.com/Royal-Navy/design-system/compare/3.12.15...3.12.16) (2022-09-30)

### Bug Fixes

- **Autocomplete:** Resolve overflowing input text tooltip problems ([46ac9a1](https://github.com/Royal-Navy/design-system/commit/46ac9a1919b5372386882bad436378ff8eb1be85))
- **Autocomplete:** Work around input overflow handling in Firefox ([3399d62](https://github.com/Royal-Navy/design-system/commit/3399d6277d1f257338d1ca5add6d8b0d85cce7cb))

## [3.12.15](https://github.com/Royal-Navy/design-system/compare/3.12.14...3.12.15) (2022-09-29)

**Note:** Version bump only for package moduk-design-system

## [3.12.14](https://github.com/Royal-Navy/design-system/compare/3.12.13...3.12.14) (2022-09-27)

**Note:** Version bump only for package moduk-design-system

## [3.12.13](https://github.com/Royal-Navy/design-system/compare/3.12.12...3.12.13) (2022-09-26)

### Bug Fixes

- **Select:** Behave as controlled component ([acc08ef](https://github.com/Royal-Navy/design-system/commit/acc08efea46ecfc9a8879e73246f8616296e805e))

## [3.12.12](https://github.com/Royal-Navy/design-system/compare/3.12.11...3.12.12) (2022-09-23)

### Bug Fixes

- **ContextMenu:** Fix incorrect initial positioning ([de7e196](https://github.com/Royal-Navy/design-system/commit/de7e196d89c490b50db37db9596d816751367066))

## [3.12.11](https://github.com/Royal-Navy/design-system/compare/3.12.10...3.12.11) (2022-09-21)

### Bug Fixes

- **CheckboxRadioBase:** Export CHECKBOX_RADIO_VARIANT ([c9d9b34](https://github.com/Royal-Navy/design-system/commit/c9d9b3411a46d468ca19027dd751be8b9bff41d7))

## [3.12.10](https://github.com/Royal-Navy/design-system/compare/3.12.9...3.12.10) (2022-09-20)

### Bug Fixes

- **Autocomplete:** Behave as controlled component ([4c497ec](https://github.com/Royal-Navy/design-system/commit/4c497ec6b819fffdb02dde272b55b13e8e9936d0))
- **Autocomplete:** Don't clear external error state automatically ([54eb82b](https://github.com/Royal-Navy/design-system/commit/54eb82bdda8f17eca5e913749ea570be651dacc0))
- **ContextMenu:** Resolve accessibility problems ([9ea35d2](https://github.com/Royal-Navy/design-system/commit/9ea35d2a0ce04f903db7b9c0ba8e7d4c819e0a73))

## [3.12.9](https://github.com/Royal-Navy/design-system/compare/3.12.8...3.12.9) (2022-09-08)

**Note:** Version bump only for package moduk-design-system

## [3.12.8](https://github.com/Royal-Navy/design-system/compare/3.12.7...3.12.8) (2022-09-05)

### Bug Fixes

- **Autocomplete:** Add missing onBlur prop ([ab5bddd](https://github.com/Royal-Navy/design-system/commit/ab5bddd0804cb49173d6ca6768b9e28e2b0c06a9))

## [3.12.7](https://github.com/Royal-Navy/design-system/compare/3.12.6...3.12.7) (2022-09-02)

### Bug Fixes

- **Autocomplete:** Handle changes to options list after initial render ([0ce97a5](https://github.com/Royal-Navy/design-system/commit/0ce97a582ccd805112d2ccd289b30973d76d2aae))

## [3.12.6](https://github.com/Royal-Navy/design-system/compare/3.12.5...3.12.6) (2022-08-31)

**Note:** Version bump only for package moduk-design-system

## [3.12.5](https://github.com/Royal-Navy/design-system/compare/3.12.4...3.12.5) (2022-08-24)

**Note:** Version bump only for package moduk-design-system

## [3.12.4](https://github.com/Royal-Navy/design-system/compare/3.12.3...3.12.4) (2022-08-23)

**Note:** Version bump only for package moduk-design-system

## [3.12.3](https://github.com/Royal-Navy/design-system/compare/3.12.2...3.12.3) (2022-08-18)

**Note:** Version bump only for package moduk-design-system

## [3.12.2](https://github.com/Royal-Navy/design-system/compare/3.12.1...3.12.2) (2022-08-11)

**Note:** Version bump only for package moduk-design-system

## [3.12.1](https://github.com/Royal-Navy/design-system/compare/3.12.0...3.12.1) (2022-08-10)

**Note:** Version bump only for package moduk-design-system

# [3.12.0](https://github.com/Royal-Navy/design-system/compare/3.11.8...3.12.0) (2022-07-21)

### Features

- **DatePicker:** Add override for current date ([73ffe35](https://github.com/Royal-Navy/design-system/commit/73ffe35a41731a2458dd64cfc80dc020202153b4))

## [3.11.8](https://github.com/Royal-Navy/design-system/compare/3.11.7...3.11.8) (2022-07-20)

### Bug Fixes

- **DatePicker:** Resolve regression with outer wrapper styling ([52df5ff](https://github.com/Royal-Navy/design-system/commit/52df5ffad71fc952f778ae4867d0d1f94b7049e1)), closes [/github.com/Royal-Navy/design-system/blob/cae408742776d39752d5004f2eea122515461f98/packages/react-component-library/cypress/e2e/DatePicker/index.cy.ts#L93](https://github.com//github.com/Royal-Navy/design-system/blob/cae408742776d39752d5004f2eea122515461f98/packages/react-component-library/cypress/e2e/DatePicker/index.cy.ts/issues/L93)

### Performance Improvements

- **Pagination:** Optimize rerenders ([be0539c](https://github.com/Royal-Navy/design-system/commit/be0539c59098f52f0adc9161b15783deb551df28))
- **TextInput:** Optimize rerenders ([dfea6d6](https://github.com/Royal-Navy/design-system/commit/dfea6d671d4b61dacb74a68492b049a75d0956ea))

## [3.11.7](https://github.com/Royal-Navy/design-system/compare/3.11.6...3.11.7) (2022-07-14)

### Bug Fixes

- **Autocomplete:** Update accessibility ([c089668](https://github.com/Royal-Navy/design-system/commit/c089668cdb2ba058b269c5b38e7f248e80ee7c0c))
- **Dropdown:** Adjust disabled opacity ([1c00d88](https://github.com/Royal-Navy/design-system/commit/1c00d88c39afa222fca42a289a31cf71a4a933e6))
- **Select:** Update accessibility ([37ac31e](https://github.com/Royal-Navy/design-system/commit/37ac31e6d6d5440132c730b28afa86e1bd585f34))
- **Sidebar:** Stop sidebar width being shrunk ([1d84a3a](https://github.com/Royal-Navy/design-system/commit/1d84a3ae3cda08fe63d4030e489d72a752ab1423))

### Performance Improvements

- **ReactComponentLibrary:** Replace uses of style prop ([fcfcbfb](https://github.com/Royal-Navy/design-system/commit/fcfcbfb1df263c61e0e0ac78e9c4e92decc71a5f))

## [3.11.6](https://github.com/Royal-Navy/design-system/compare/3.11.5...3.11.6) (2022-07-12)

### Bug Fixes

- **DatePicker:** Fix accessibility ([8ab27c9](https://github.com/Royal-Navy/design-system/commit/8ab27c90448059fd44b4b2abd86f9fc015a83d7f))

## [3.11.5](https://github.com/Royal-Navy/design-system/compare/3.11.4...3.11.5) (2022-07-06)

**Note:** Version bump only for package moduk-design-system

## [3.11.4](https://github.com/Royal-Navy/design-system/compare/3.11.3...3.11.4) (2022-07-05)

**Note:** Version bump only for package moduk-design-system

## [3.11.3](https://github.com/Royal-Navy/design-system/compare/3.11.2...3.11.3) (2022-06-29)

**Note:** Version bump only for package moduk-design-system

## [3.11.2](https://github.com/Royal-Navy/design-system/compare/3.11.1...3.11.2) (2022-06-22)

**Note:** Version bump only for package moduk-design-system

## [3.11.1](https://github.com/Royal-Navy/design-system/compare/3.11.0...3.11.1) (2022-06-20)

### Bug Fixes

- **CRATemplate:** Fix installation error with React 18.2.0 ([3a80788](https://github.com/Royal-Navy/design-system/commit/3a80788dafd2eda9355d89ce8fe19259cf144522))

# [3.11.0](https://github.com/Royal-Navy/design-system/compare/3.10.0...3.11.0) (2022-06-08)

### Features

- **Logger:** Update `RNDS_LOG_LEVEL` env var ([da12d80](https://github.com/Royal-Navy/design-system/commit/da12d804cfcb91fb0dcf8f05402f804ad55319b0))
- **NumberInput:** Add ability to increment decrement with keyboard ([536bce4](https://github.com/Royal-Navy/design-system/commit/536bce411164734d871820fdbd5ba6f45407334c))
- **NumberInput:** Handle floating point arithmetic ([141ac6e](https://github.com/Royal-Navy/design-system/commit/141ac6eebf92518fa2d5599d611bff08591a9e4a))

# [3.10.0](https://github.com/Royal-Navy/design-system/compare/3.9.2...3.10.0) (2022-06-07)

### Bug Fixes

- **Autocomplete:** Allow cursor position ([067b38f](https://github.com/Royal-Navy/design-system/commit/067b38f7476d0b8c66fde2c3148a17c2fdfc6ed3))
- **CRATemplate:** Add override for React to avoid mixed React versions ([031ba46](https://github.com/Royal-Navy/design-system/commit/031ba4618f0a95ca07e848c5bbeeb507c04e6c60))
- **CRATemplate:** Use React 18 createRoot API ([177237f](https://github.com/Royal-Navy/design-system/commit/177237f8eb60b5a847be47a8c55951f621a927d9))

### Features

- **CRATemplate:** Update to React Router v6 ([ec6cfda](https://github.com/Royal-Navy/design-system/commit/ec6cfdad078e076a32c800250e06db7dae712805))
- **CRATemplate:** Update user-event and Apollo client ([f783ed4](https://github.com/Royal-Navy/design-system/commit/f783ed43c4fc24e7168b079b0a8f475c31988434))

## [3.9.2](https://github.com/Royal-Navy/design-system/compare/3.9.1...3.9.2) (2022-05-30)

### Bug Fixes

- **NumberInput:** Display initial value of zero correctly ([2aec964](https://github.com/Royal-Navy/design-system/commit/2aec964bd884816cf3e08dce9811fadc05309d0e))

## [3.9.1](https://github.com/Royal-Navy/design-system/compare/3.9.0...3.9.1) (2022-05-27)

**Note:** Version bump only for package moduk-design-system

# [3.9.0](https://github.com/Royal-Navy/design-system/compare/3.8.2...3.9.0) (2022-05-17)

### Bug Fixes

- **Drawer:** Correct z-index CSS rule ([7e81018](https://github.com/Royal-Navy/design-system/commit/7e81018ef8d3d4d9e3f2f62ba316458eff6d8f29))
- **Dropdown:** Correct box-shadow CSS rule ([d596aae](https://github.com/Royal-Navy/design-system/commit/d596aaeca6472d22d9af4779cfae9ec25aefdd72))
- **Masthead:** Correct search bar z-index ([1c080b5](https://github.com/Royal-Navy/design-system/commit/1c080b5ad1351b5a7ade10f9ff17af39e3c43806))
- **Masthead:** Remove broken search box input font-size rules ([ea15bc9](https://github.com/Royal-Navy/design-system/commit/ea15bc906043fbe16ca08a70bd3ae7d213b18773))
- **Popover:** Apply missing `aria-label` attribute ([6ad3162](https://github.com/Royal-Navy/design-system/commit/6ad31628f52a7773adab1fb8aa67286fe02b07f2))

### Features

- **Storybook:** Add performance addon ([af655ea](https://github.com/Royal-Navy/design-system/commit/af655eab841086788fe36db8a7c168467b138f44))

## [3.8.2](https://github.com/Royal-Navy/design-system/compare/3.8.1...3.8.2) (2022-05-09)

**Note:** Version bump only for package moduk-design-system

## [3.8.1](https://github.com/Royal-Navy/design-system/compare/3.8.0...3.8.1) (2022-05-05)

**Note:** Version bump only for package moduk-design-system

# [3.8.0](https://github.com/Royal-Navy/design-system/compare/3.7.5...3.8.0) (2022-04-28)

### Bug Fixes

- **FloatingBox:** Resolve strict mode transition warning ([b63c57c](https://github.com/Royal-Navy/design-system/commit/b63c57cf5e7c9ee1aa06153428ac31648f3d1a07))
- **Select:** Escape trapped focus ([5eab040](https://github.com/Royal-Navy/design-system/commit/5eab040d5d7625194d57c25094682b7d3fac0fb6))

### Features

- **Autocomplete:** Focus toggle button ([381a3a1](https://github.com/Royal-Navy/design-system/commit/381a3a1077a056ce87eee5949e7dc1ae6fdf663d))

## [3.7.5](https://github.com/Royal-Navy/design-system/compare/3.7.4...3.7.5) (2022-04-25)

### Bug Fixes

- **CRATemplate:** Resolve react@18 dep clash ([46d565b](https://github.com/Royal-Navy/design-system/commit/46d565b300f4eea6537cd1b12076cf0013efcb94))
- **Forms:** Stop long input labels wrapping ([8aff253](https://github.com/Royal-Navy/design-system/commit/8aff2534a751f7cf18d73c677fe7113059b90d1c))

## [3.7.4](https://github.com/Royal-Navy/design-system/compare/3.7.3...3.7.4) (2022-04-14)

### Bug Fixes

- **CheckboxRadioBase:** Resolve 'nested-interactive' axe v4 error ([369d808](https://github.com/Royal-Navy/design-system/commit/369d80884acf93c047406edfb556563554832e1b))
- **Radio:** Correct no-container focus styling ([14defe9](https://github.com/Royal-Navy/design-system/commit/14defe9e0553c0be921683537561f1ae6d6d9f06))
- **Tooltip:** Add missing border unit ([8507d7f](https://github.com/Royal-Navy/design-system/commit/8507d7f9656dbe74593c33ef9bb02aeed243498a))

## [3.7.3](https://github.com/Royal-Navy/design-system/compare/3.7.2...3.7.3) (2022-04-11)

### Bug Fixes

- **Checkbox:** Improve no-container disabled styling ([54bcbc4](https://github.com/Royal-Navy/design-system/commit/54bcbc420639ea8a1f011752503949af100e233f))
- **Radio:** Improve no-container disabled styling ([d13f597](https://github.com/Royal-Navy/design-system/commit/d13f59731ad84fefb2859a8e0e448937b71ba20d))

## [3.7.2](https://github.com/Royal-Navy/design-system/compare/3.7.1...3.7.2) (2022-04-05)

### Bug Fixes

- **CheckboxRadioBase:** Enable usage as controlled component ([db88bc3](https://github.com/Royal-Navy/design-system/commit/db88bc3d055b2b874fafe6a406030082f11a01e4))
- **Forms:** Resolve broken react-hook-form prepopulated usage ([5537eb4](https://github.com/Royal-Navy/design-system/commit/5537eb4f1d46f272be58219ed211f5dad9a186c5))
- **Forms:** Set checked attribute for native initialValues ([563c864](https://github.com/Royal-Navy/design-system/commit/563c8644d4f7e5bc2fe796fab081284353b52096))

## [3.7.1](https://github.com/Royal-Navy/design-system/compare/3.7.0...3.7.1) (2022-03-31)

### Bug Fixes

- **FloatingBox:** Resolve 'aria-dialog-name' axe v4 error in stories ([42d2120](https://github.com/Royal-Navy/design-system/commit/42d2120facadbf211fd9e25a642dd9a11b1eeef3))
- **List:** Resolve 'aria-required-parent' axe v4 errors ([11a9027](https://github.com/Royal-Navy/design-system/commit/11a9027c9bf3b204b2f70596ecf38f400c56270e))
- **Modal:** Resolve 'aria-dialog-name' axe v4 error in stories ([fdc8416](https://github.com/Royal-Navy/design-system/commit/fdc8416b12d8324a7531ac4b4ab7d45f047e8408))
- **TabNav:** Resolve 'nested-interactive' axe v4 errors ([c4e23e9](https://github.com/Royal-Navy/design-system/commit/c4e23e95cdc8d5637b76489bb5dc0174bd5cbbe6))
- **TabSet:** Resolve 'nested-interactive' axe v4 errors ([f62fa7c](https://github.com/Royal-Navy/design-system/commit/f62fa7cc21f021577ec441ee33906f8eda35e30a))

# [3.7.0](https://github.com/Royal-Navy/design-system/compare/3.6.0...3.7.0) (2022-03-30)

### Bug Fixes

- **IconLibrary:** Resolve installation errors ([131c193](https://github.com/Royal-Navy/design-system/commit/131c19373617a15192c2f01977bf25800529c383))

### Features

- **Masthead:** Integrate tab nav changes ([cb20e80](https://github.com/Royal-Navy/design-system/commit/cb20e8033debd89169ada69f1ad74beb4090f063))

# [3.6.0](https://github.com/Royal-Navy/design-system/compare/3.5.3...3.6.0) (2022-03-29)

### Bug Fixes

- **SelectBase:** Resolve inconsistent popover in Chrome ([dcbd104](https://github.com/Royal-Navy/design-system/commit/dcbd10448a989150bddbbc57cb3be770a3a30cdb))

### Features

- **DatePicker:** Change button variant to tertiary ([86321e3](https://github.com/Royal-Navy/design-system/commit/86321e39e921b27b5806705780d3a0eb8fecf60c))
- **DescriptionList:** Add ability to programmatically toggle `isOpen` ([1f5ff9d](https://github.com/Royal-Navy/design-system/commit/1f5ff9d531f35c7b3de2c6d3c623454870cdf428))
- **Timeline:** Change toolbar button variant to tertiary ([b68ed74](https://github.com/Royal-Navy/design-system/commit/b68ed743060cfc3da330f97a1f66b3143ccb943c))

## [3.5.3](https://github.com/Royal-Navy/design-system/compare/3.5.2...3.5.3) (2022-03-23)

### Bug Fixes

- **NumberInputE:** Deprecate `min` and `max` ([6dbf271](https://github.com/Royal-Navy/design-system/commit/6dbf2717f6e608a8fe6efb28438da1fb4c5febf0))

## [3.5.2](https://github.com/Royal-Navy/design-system/compare/3.5.1...3.5.2) (2022-03-22)

### Bug Fixes

- **Storybook:** Disable object props ([f75cccd](https://github.com/Royal-Navy/design-system/commit/f75cccdcc579a0b49185a4cb6a413624a1c41fa4))

## [3.5.1](https://github.com/Royal-Navy/design-system/compare/3.5.0...3.5.1) (2022-03-21)

**Note:** Version bump only for package moduk-design-system

# [3.5.0](https://github.com/Royal-Navy/design-system/compare/3.4.0...3.5.0) (2022-03-17)

### Features

- **TabSet:** Add bold text ([d3ade47](https://github.com/Royal-Navy/design-system/commit/d3ade477b2412155c9ed978efc90ed498e94386a))

# [3.4.0](https://github.com/Royal-Navy/design-system/compare/3.3.0...3.4.0) (2022-03-16)

### Features

- **Select:** Add ability to hide clear button ([a8c8b6b](https://github.com/Royal-Navy/design-system/commit/a8c8b6b55f58d82f357ad23cca22babe583e29da))
- **TabNav:** Update styles ([38201c1](https://github.com/Royal-Navy/design-system/commit/38201c1373ce19ca98c2e194162b60fef2e92788))

# [3.3.0](https://github.com/Royal-Navy/design-system/compare/3.2.2...3.3.0) (2022-03-14)

### Features

- **TabSet:** Update styles ([7295bba](https://github.com/Royal-Navy/design-system/commit/7295bbaaa2406d41bb3282909f8981dc1a070c44))

## [3.2.2](https://github.com/Royal-Navy/design-system/compare/3.2.1...3.2.2) (2022-03-11)

### Bug Fixes

- **Alert:** Ensure IDs are stable between renders ([0daf5cd](https://github.com/Royal-Navy/design-system/commit/0daf5cd412188ac503373b6293d35067b6ef8e22))
- **Autocomplete:** Ensure IDs are stable between renders ([c7d61b8](https://github.com/Royal-Navy/design-system/commit/c7d61b8d9892d532cef31af6181e1deea0534c0a))
- **CheckboxRadioBase:** Ensure ID is stable between renders ([9cd0187](https://github.com/Royal-Navy/design-system/commit/9cd018724729c2a64ed31a5abd910d1cec358ea2))
- **DescriptionList:** Ensure IDs are stable between renders ([0c079b4](https://github.com/Royal-Navy/design-system/commit/0c079b4b8a712eeda80a75531fe231985ca060e7))
- **Dialog:** Ensure IDs are stable between renders ([3ffce55](https://github.com/Royal-Navy/design-system/commit/3ffce552e126d9fcd01d28910a059f21b7163409))
- **FloatingBox:** Ensure ID is stable between renders ([df30ce9](https://github.com/Royal-Navy/design-system/commit/df30ce9a9ab93619511377fa02a532190c1c5aca))
- **List:** Ensure item heading IDs are stable between renders ([5027088](https://github.com/Royal-Navy/design-system/commit/5027088686b91ed621c22218d60c4348224d03c8))
- **NumberInput:** Ensure IDs are stable between renders ([1a678a3](https://github.com/Royal-Navy/design-system/commit/1a678a30a2f4b7b6cf66448aa7ee02299b61ca80))
- **Pagination:** Ensure input name is stable between renders ([28354ba](https://github.com/Royal-Navy/design-system/commit/28354ba20994cd8605154f0d61502b55c4b75710))
- **Popover:** Ensure stable ID between renders ([7fac91a](https://github.com/Royal-Navy/design-system/commit/7fac91a26f2424dce7ff7613c87ed9605eb98d58))
- **Select:** Ensure ID is stable between renders ([dc19e0f](https://github.com/Royal-Navy/design-system/commit/dc19e0f9308a0245e21d77f90a34e8f456c970cc))
- **Sidebar:** Ensure notification content IDs are stable between renders ([6cfa8cb](https://github.com/Royal-Navy/design-system/commit/6cfa8cb85092204e61664dac986bf5541fbba280))
- **TextArea:** Ensure ID is stable between renders ([2c9c09d](https://github.com/Royal-Navy/design-system/commit/2c9c09df63af8b14451d72e09f1b09ef83846524))
- **TextInput:** Ensure ID is stable between renders ([f83ef16](https://github.com/Royal-Navy/design-system/commit/f83ef1632c2f32d947bbe18d11e60f3e2d54356d))
- **Tooltip:** Ensure IDs are stable between renders ([6478c17](https://github.com/Royal-Navy/design-system/commit/6478c179aba8fac949996487d59a82156a88ca3f))

## [3.2.1](https://github.com/Royal-Navy/design-system/compare/3.2.0...3.2.1) (2022-03-10)

### Bug Fixes

- **ComponentSizeType:** Correct type definition ([19c79b9](https://github.com/Royal-Navy/design-system/commit/19c79b91ca9294516ba072a07c5818b4e63a23c5))
- **Radio:** Handle implicit deselection of radio ([faa2067](https://github.com/Royal-Navy/design-system/commit/faa20675832b3a23ca20ee3f2371b29424d89855))
- **Radio:** Resolve incorrect active container background color ([b90c381](https://github.com/Royal-Navy/design-system/commit/b90c381744226d50f4df25f12a29de7fc4bf4079))

# [3.2.0](https://github.com/Royal-Navy/design-system/compare/3.1.1...3.2.0) (2022-03-07)

### Features

- **Button:** Update styles to match updated design ([405badc](https://github.com/Royal-Navy/design-system/commit/405badc6f99a2431244b443ab2a5824e8bbe09c9))
- **DatePicker:** Integrate updated button styles ([e098e72](https://github.com/Royal-Navy/design-system/commit/e098e721a8e5f3dd2e2aaf959982b35a9511aa6a))

## [3.1.1](https://github.com/Royal-Navy/design-system/compare/3.1.0...3.1.1) (2022-03-04)

### Bug Fixes

- **CRATemplate:** Remove Formik dependency ([760e433](https://github.com/Royal-Navy/design-system/commit/760e433b62a6d910e74273e16d41f56539f8faaa))

# [3.1.0](https://github.com/Royal-Navy/design-system/compare/2.80.3...3.1.0) (2022-03-01)

### Bug Fixes

- **DataList:** Adjust styles ([71f196f](https://github.com/Royal-Navy/design-system/commit/71f196f4a1561ca1148b3d8950100dce3bc10eb0))
- **DescriptionList:** Resolve strict null errors ([ac2908e](https://github.com/Royal-Navy/design-system/commit/ac2908eeb58f7abeec4209e765bd9ea5557303df))
- **DismissibleBanner:** Fix typo ([64ea6e5](https://github.com/Royal-Navy/design-system/commit/64ea6e51f68d140f888fb2fc9149c885f0a2afa6))
- **DismissibleBanner:** Resolve strict null errors ([502fbfd](https://github.com/Royal-Navy/design-system/commit/502fbfde6807fdcfadbb92032c311b08542fcd5e))
- **Drawer:** Resolve Storybook docs rendering issues ([bc2e79f](https://github.com/Royal-Navy/design-system/commit/bc2e79f568bac986303d5cf818cab89c03af4055))
- **Fonts:** Update Lato source files ([fce45b3](https://github.com/Royal-Navy/design-system/commit/fce45b3a8a78d7868f9a941e9e83811b14c5e583))
- **GlobalStyleProvider:** Add missing anchor styles ([e26c9ed](https://github.com/Royal-Navy/design-system/commit/e26c9edec006e58f3753268c17436049f5db454f))
- **GlobalStyleProvider:** Correctly set the root font-size ([27dde5b](https://github.com/Royal-Navy/design-system/commit/27dde5b723d415a4a68808840130d9c06051286c))
- **ReactComponentLibrary:** Fix default-param-last ([b482364](https://github.com/Royal-Navy/design-system/commit/b4823644f753ef056d22c7efb45dfe5137906f39))
- **ReactComponentLibrary:** Fix no-promise-executor-return ([77457f3](https://github.com/Royal-Navy/design-system/commit/77457f3001be70698ca5de2ce824ecdea87121e6))
- **ReactComponentLibrary:** Fix react/jsx-no-constructed-context-values ([ae5fc7a](https://github.com/Royal-Navy/design-system/commit/ae5fc7ac8b83feff41cda0fd40c74d72dbb1ea79))
- **ReactComponentLibrary:** Fix react/jsx-no-useless-fragment ([0abab68](https://github.com/Royal-Navy/design-system/commit/0abab68b67e6a8bc004618e3d4c8b01808f65689))
- **ReactComponentLibrary:** Fix react/no-unstable-nested-components ([5bce765](https://github.com/Royal-Navy/design-system/commit/5bce765f765e172cedd258009e6aaee8bbc5073e))
- **Storybook:** Add `GlobalStyleProvider` global decorator ([cbc3b4a](https://github.com/Royal-Navy/design-system/commit/cbc3b4a9ccac6b180dd7a26fbb8219bd99d36d2f))
- **Storybook:** Remove duplicate font loading ([d9a91c9](https://github.com/Royal-Navy/design-system/commit/d9a91c9097f84cfa002495ffb380d6b523f3b53c))
- **Timeline:** Add hasSide prop ([d715369](https://github.com/Royal-Navy/design-system/commit/d715369856625e5aa15d349a744985c0aadeb0fc))
- **Timeline:** Resolve strict null errors and correct default today date ([63c4848](https://github.com/Royal-Navy/design-system/commit/63c4848877a872115940fd3d87a13f9d3f337998))

### Features

- **Autocomplete:** Expose stable implementation ([9f3cab0](https://github.com/Royal-Navy/design-system/commit/9f3cab09ed3ba665df0f28250705140ebfa0a821))
- **Button:** Replace deprecated implementation ([f416322](https://github.com/Royal-Navy/design-system/commit/f4163227744569d22dcbd1a966f0dacc5ea8a42c))
- **CheckboxE:** Add description ([778d11f](https://github.com/Royal-Navy/design-system/commit/778d11ff0cdd489ebcf9a4e1ce03c52b090f475d))
- **CheckboxE:** Add no-container variant ([7e487ee](https://github.com/Royal-Navy/design-system/commit/7e487eea0d5cead15e886e0c285547a350a02afd))
- **CheckboxE:** Allow arbitrary content ([448dfa3](https://github.com/Royal-Navy/design-system/commit/448dfa35702ff086e8d632364d7e338db71c8b06))
- **Checkbox:** Replace deprecated implementation ([8594ea1](https://github.com/Royal-Navy/design-system/commit/8594ea1b3e0f01a041a2cb97bda504977e0dd19a))
- **ContextMenu:** Position based on available screen real estate ([abfb7d3](https://github.com/Royal-Navy/design-system/commit/abfb7d3b2110fb857e0b04860d159c061783c1c1))
- **ContextMenu:** Raise callback with event ([261842e](https://github.com/Royal-Navy/design-system/commit/261842e699170145bb8290336a5e7fc26cb44e5e))
- **DatePicker:** Replace deprecated implementation ([cd7d589](https://github.com/Royal-Navy/design-system/commit/cd7d589e8e5712735702c4548c0f68cd01051e44))
- **DesignTokens:** Enable strict null checks ([22426a2](https://github.com/Royal-Navy/design-system/commit/22426a2dea99e6a4634d4513ae19dcc3ed3ba884))
- **ESLintConfigReact:** Update eslint-config-airbnb to version 19 ([baa39fb](https://github.com/Royal-Navy/design-system/commit/baa39fb59575257df38bdeeb5f49e6a3cf17bf21))
- **Field:** Apply ARIA attributes ([18fc18a](https://github.com/Royal-Navy/design-system/commit/18fc18a7bcd92f6758436c779026f683619f07ac))
- **Fieldset:** Implement component ([5af37a8](https://github.com/Royal-Navy/design-system/commit/5af37a857ef6eef8bc117d76365486c2522b604d))
- **Forms:** Create base `Field` component ([e1e9012](https://github.com/Royal-Navy/design-system/commit/e1e901262e725e312898f203824530875669ec9b))
- **Forms:** Leverage `Field` component in Native form ([b44e69d](https://github.com/Royal-Navy/design-system/commit/b44e69dfaecc974ecbe159766408d7d6d49d3c14))
- **Forms:** Leverage `Field` component in react-hook-form ([b807bec](https://github.com/Royal-Navy/design-system/commit/b807beca63acffc3e985ca3fcb474663a78a4cbb))
- **Forms:** Remove `Formik` centric code ([7800239](https://github.com/Royal-Navy/design-system/commit/78002391500683837e64877cfc50378c6eab1150))
- **GlobalStyleProvider:** Remove root font-size breakpoints ([8ad9bbc](https://github.com/Royal-Navy/design-system/commit/8ad9bbcf00ae5b66c708b7a6d6b8d243d3cb9117))
- **IconLibrary:** Enable strict null checks ([92240dc](https://github.com/Royal-Navy/design-system/commit/92240dc1ae42f3716156144426c67ed6401af21c))
- **Masthead:** Call callback with event ([85bddec](https://github.com/Royal-Navy/design-system/commit/85bddecd17c7a4cdbd04ecafb02dfa568a095ed3))
- **Masthead:** Update default `Logo` icon ([b87113a](https://github.com/Royal-Navy/design-system/commit/b87113a36a953f7ac846f7477129129d6c575835))
- **NumberInput:** Replace deprecated implementation ([bb26195](https://github.com/Royal-Navy/design-system/commit/bb26195dbb1beb5638afa637d501f00de26f2dfb))
- **Pagination:** Call callback with event ([54eee8e](https://github.com/Royal-Navy/design-system/commit/54eee8e9ad19058dafc9d2d880141d55699a376a))
- **RadioE:** Add description ([71c5910](https://github.com/Royal-Navy/design-system/commit/71c5910c0f7f7976f80ce8ab84dffef976d09cd1))
- **RadioE:** Add no-container variant ([fd1e2a8](https://github.com/Royal-Navy/design-system/commit/fd1e2a8d3ba361799352fbb86cd815bdbd17e997))
- **RadioE:** Allow arbitrary content ([1db03de](https://github.com/Royal-Navy/design-system/commit/1db03de56258faa0f0b0dcfe61cba5c156e5ed3d))
- **Radio:** Replace deprecated implementation ([8ed9f3f](https://github.com/Royal-Navy/design-system/commit/8ed9f3f757928ef6bfb3423dcc483a12a1e8ef3a))
- **RangeSlider:** Replace deprecated implementation ([a86e222](https://github.com/Royal-Navy/design-system/commit/a86e22230a45af052aacae65d75398a3997015f1))
- **ReactComponentLibrary:** Turn on strict null checks ([f7bc716](https://github.com/Royal-Navy/design-system/commit/f7bc7164ed46f5f38df38bf2c4ae1bcd735b40bd))
- **Searchbar:** Call callback with event ([9e862b8](https://github.com/Royal-Navy/design-system/commit/9e862b83226f56fae2f305763f5f9ce6527c8eb9))
- **SectionDivider:** Implement component ([9a12b10](https://github.com/Royal-Navy/design-system/commit/9a12b1063457c914e7eb875e6f06358c7266712f))
- **Select:** Replace deprecated implementation ([f6b56ac](https://github.com/Royal-Navy/design-system/commit/f6b56aca3bc78eca2ad37f8757cd3c653c73c2a4))
- **Sidebar:** Expose stable implementation ([0f53a32](https://github.com/Royal-Navy/design-system/commit/0f53a3299f8c788fcdd681b60b6aa7afa5c4c61d))
- **Switch:** Replace deprecated implementation ([aabe4ac](https://github.com/Royal-Navy/design-system/commit/aabe4ac3fa0473148ee1e40e7864db637c66825c))
- **TabSet:** Call callback with event ([d941b7b](https://github.com/Royal-Navy/design-system/commit/d941b7bf812dd84edeaa0016e027be989d22f6c2))
- **TabSet:** Improve scrolling behaviour ([a8bbd60](https://github.com/Royal-Navy/design-system/commit/a8bbd60eae2c5c2df6b9c422b06d86cc87b62563))
- **TextArea:** Replace deprecated implementation ([67897e4](https://github.com/Royal-Navy/design-system/commit/67897e4d064bd7b62c1b417e9070239e253ca38b))
- **TextInput:** Replace deprecated implementation ([2592488](https://github.com/Royal-Navy/design-system/commit/25924882e6a2778e5d215f1d376d24aa28513c4f))
- **Timeline:** Remove deprecated `isBeforeStart` and `isAfterEnd` ([2f1304a](https://github.com/Royal-Navy/design-system/commit/2f1304a4ceb7e4b9e10802564dae31c329266ca3))
- **Timeline:** Remove deprecated `TimelineSide` ([d6db84a](https://github.com/Royal-Navy/design-system/commit/d6db84aa5ec2532fe9b258242350e916d953e495))
- **TimelineWeeks:** Remove some redundant `render` params ([757f1bd](https://github.com/Royal-Navy/design-system/commit/757f1bd28f54140e4d4cd2ab729956aab32376da))

## [2.80.3](https://github.com/Royal-Navy/design-system/compare/2.80.2...2.80.3) (2022-02-21)

**Note:** Version bump only for package moduk-design-system

## [2.80.2](https://github.com/Royal-Navy/design-system/compare/2.80.1...2.80.2) (2022-02-15)

### Bug Fixes

- **Modal:** Stop regenerating IDs on every render ([ba3d2a0](https://github.com/Royal-Navy/design-system/commit/ba3d2a01866fcf91f0c02dd760143774d45589e0))

## [2.80.1](https://github.com/Royal-Navy/design-system/compare/2.80.0...2.80.1) (2022-02-11)

### Bug Fixes

- **CheckboxE:** Resolve strict null errors ([d374ab7](https://github.com/Royal-Navy/design-system/commit/d374ab7d9790fd0daf6bf3b21d25e781c113d97f))
- **Container:** Resolve strict null errors ([821d7f4](https://github.com/Royal-Navy/design-system/commit/821d7f47e924483d6d2e6ff15a13e6f57534cb06))
- **DatePickerE:** Resolve strict null errors ([c9ea13f](https://github.com/Royal-Navy/design-system/commit/c9ea13f97b197f4880a96fdf8111ec8d5e309df8))
- **FloatingBox:** Resolve strict null errors ([0e7edc0](https://github.com/Royal-Navy/design-system/commit/0e7edc06d496c6f6900f80d38c24f8093a03f0e8))
- **GlobalStyleProvider:** Resolve strict null error ([a0957ee](https://github.com/Royal-Navy/design-system/commit/a0957ee4cce50ee1e30a1a5c9cd6773ef8471ae4))
- **List:** Resolve strict null errors ([fb8c3f2](https://github.com/Royal-Navy/design-system/commit/fb8c3f2fe3e4812163e97df35a22e4c0d3a5bc67))
- **Masthead:** Resolve strict null errors ([7d4c9d2](https://github.com/Royal-Navy/design-system/commit/7d4c9d26973ab044a1872f87c584fd7067567111))
- **NumberInputE:** Resolve strict null errors ([19bcb14](https://github.com/Royal-Navy/design-system/commit/19bcb14d8fa1cf9d7d4f6b4cd5b42ec63719c747))
- **RadioE:** Resolve strict null errors ([298fbcd](https://github.com/Royal-Navy/design-system/commit/298fbcd7964e2bce74f371c1a51cbf7b27363405))
- **RangeSliderE:** Resolve strict null errors ([8b6800c](https://github.com/Royal-Navy/design-system/commit/8b6800caeb407464cea3edca5bf50dfe344d2d29))
- **SelectE:** Resolve strict null errors ([de80514](https://github.com/Royal-Navy/design-system/commit/de80514fabaefd7d82c9d3991bd9e7eed66284e0))
- **SidebarE:** Resolve strict null errors ([778ac36](https://github.com/Royal-Navy/design-system/commit/778ac3684949bd8ebff65b172089de7808caaac5))
- **SwitchE:** Resolve strict null errors ([f1736e5](https://github.com/Royal-Navy/design-system/commit/f1736e57ae1896b553524975ae3caeb4a3c6306c))
- **Table:** Resolve strict null errors ([88c7574](https://github.com/Royal-Navy/design-system/commit/88c7574ae57ca24137e6caad5dfbb5780faab167))
- **Toast:** Resolve strict null errors ([02b1520](https://github.com/Royal-Navy/design-system/commit/02b15201208770fc81194b6caaa60f9550cd968c))
- **Tooltip:** Resolve strict null error ([f16a198](https://github.com/Royal-Navy/design-system/commit/f16a19873b719847e6450af2fae1bd96aebc8dd8))
- **UseClickMenu:** Resolve strict null errors ([385688b](https://github.com/Royal-Navy/design-system/commit/385688b7de187773b1c519eca1068b545a3a4b8b))

# [2.80.0](https://github.com/Royal-Navy/design-system/compare/2.79.3...2.80.0) (2022-02-09)

### Bug Fixes

- **Alert:** Resolve strict null errors ([d450510](https://github.com/Royal-Navy/design-system/commit/d450510dbbd1e58b7bb2dbd9a0f1350aaebe2246))
- **Breadcrumbs:** Resolve strict null errors ([bef0bd2](https://github.com/Royal-Navy/design-system/commit/bef0bd206bd74ae6d8ea9bd13ae6dab42d4c3620))
- **ButtonE:** Resolve strict null errors ([8ee7b82](https://github.com/Royal-Navy/design-system/commit/8ee7b82160a4271dc0f59e0facad5071f8b2d436))
- **CheckboxE:** Fix disabled, unchecked styling ([4ebed3b](https://github.com/Royal-Navy/design-system/commit/4ebed3b7cadfebabdb0e4389c6aa6c876d9aec47))
- **CheckboxE:** Fix hover and active border glitch in Firefox ([1fa60d9](https://github.com/Royal-Navy/design-system/commit/1fa60d98ff5fea70fb47f9b1c942de38576556ab))
- **ContextMenu:** Resolve strict null errors ([c3dbd23](https://github.com/Royal-Navy/design-system/commit/c3dbd23740f3bcea94aaced17c7dd2350f082c6a))
- **Drawer:** Resolve strict null errors ([9789689](https://github.com/Royal-Navy/design-system/commit/978968912600945f258b8a082b502e13152cb48f))
- **Popover:** Resolve strict null errors ([492bccf](https://github.com/Royal-Navy/design-system/commit/492bccfcabba65b520829f8dba9f2a8e7e76df8c))
- **TextAreaE:** Resolve strict null errors ([bbd93ac](https://github.com/Royal-Navy/design-system/commit/bbd93ac77298f330f0c6d3dd3ba97c2401d2b252))
- **TextInputE:** Resolve strict null error ([3179391](https://github.com/Royal-Navy/design-system/commit/3179391a375d3a628ef0684aa15587bb7a417046))
- **Tooltip:** Resolve strict null errors ([9b3cd02](https://github.com/Royal-Navy/design-system/commit/9b3cd0250124a96b15fc9a57de9744dee7a725a7))

### Features

- **SelectE:** Truncate overflowing options and display tooltip ([1b3f4c4](https://github.com/Royal-Navy/design-system/commit/1b3f4c4ba11c3f31b336e2201535742bb9f3b65c))

## [2.79.3](https://github.com/Royal-Navy/design-system/compare/2.79.2...2.79.3) (2022-02-07)

### Bug Fixes

- **RadioE:** Fix glitches with hover and active checkmark borders ([9c5ba1b](https://github.com/Royal-Navy/design-system/commit/9c5ba1bef76feb313a5dd77e7aa64a320de1c6f9))
- **RadioE:** Fix styling for disabled states ([236248c](https://github.com/Royal-Navy/design-system/commit/236248c6aec7d9bfe0664f0d477b414f99986e92))

## [2.79.2](https://github.com/Royal-Navy/design-system/compare/2.79.1...2.79.2) (2022-02-02)

### Bug Fixes

- **CheckboxE:** Fix inability to use space to toggle state in Firefox ([666b6f9](https://github.com/Royal-Navy/design-system/commit/666b6f9148ff07fd7a6ff28fbba0f0dd186136cb))
- **RadioE:** Prevent possible loop in click handler ([6b3e82d](https://github.com/Royal-Navy/design-system/commit/6b3e82dbfe9edddacf390d2c89e74244d24a8e62))

## [2.79.1](https://github.com/Royal-Navy/design-system/compare/2.79.0...2.79.1) (2022-01-28)

### Bug Fixes

- **NumberInputE:** Allow negative values to be typed or pasted ([196fd18](https://github.com/Royal-Navy/design-system/commit/196fd18a85f43298ee3b6eccc7a376c0327bd368))
- **NumberInputE:** Show error border if single minus sign entered ([d8c0501](https://github.com/Royal-Navy/design-system/commit/d8c05017e750ef565dbed0859f555ae903e38fd9))
- **Select:** Check callback exists before invoking ([fb7a949](https://github.com/Royal-Navy/design-system/commit/fb7a94973d01f3446c275e7131ad62aaba82b890))
- **Select:** Handle long selected values ([80f2e29](https://github.com/Royal-Navy/design-system/commit/80f2e298ca398d586309273463cd4dd5993fb06b))

# [2.79.0](https://github.com/Royal-Navy/design-system/compare/2.78.2...2.79.0) (2022-01-27)

### Features

- **AutocompleteE:** Handle focus behaviour ([257e7fc](https://github.com/Royal-Navy/design-system/commit/257e7fcf990e4e8eaa38644ed4f4d6ffe6deaaaf))

## [2.78.2](https://github.com/Royal-Navy/design-system/compare/2.78.1...2.78.2) (2022-01-25)

### Bug Fixes

- **DatePickerE:** Allow state to be held externally ([64a2e36](https://github.com/Royal-Navy/design-system/commit/64a2e36f05c6a2c8cacbf7204e979af315290e29))

## [2.78.1](https://github.com/Royal-Navy/design-system/compare/2.78.0...2.78.1) (2022-01-24)

**Note:** Version bump only for package moduk-design-system

# [2.78.0](https://github.com/Royal-Navy/design-system/compare/2.77.0...2.78.0) (2022-01-21)

### Bug Fixes

- **AutocompleteE:** Fix transformed label ([9a95ac4](https://github.com/Royal-Navy/design-system/commit/9a95ac48fb64926860e3ec4bb2f65dee6057b145))

### Features

- **AutocompleteE:** Highlight first item ([7f21e90](https://github.com/Royal-Navy/design-system/commit/7f21e907cbd3c8494588e6a162b2252217f325a4))
- **SelectE:** Add No results ([0cb70fc](https://github.com/Royal-Navy/design-system/commit/0cb70fc8445a50b784b3ce82519ebd9f8e34f6b9))

# [2.77.0](https://github.com/Royal-Navy/design-system/compare/2.76.0...2.77.0) (2022-01-19)

### Bug Fixes

- **DatePickerE:** Remove outline on sheet month navigation buttons ([f54f298](https://github.com/Royal-Navy/design-system/commit/f54f2982ba8ed0682b39463d869f355c2c704e1c))
- **NumberInputE:** Enable stepping of floats with varying precision ([efa3214](https://github.com/Royal-Navy/design-system/commit/efa32148d7fb45b722490b2c7862674a274b3299))

### Features

- **DatePickerE:** Add focus trap ([4633f53](https://github.com/Royal-Navy/design-system/commit/4633f53868ce5ad3368c60f7bae385ecf3e84157))

# [2.76.0](https://github.com/Royal-Navy/design-system/compare/2.75.0...2.76.0) (2022-01-17)

### Bug Fixes

- **NumberInputE:** Don't blur buttons on click ([7a2c9e7](https://github.com/Royal-Navy/design-system/commit/7a2c9e7917cb15926ef2fe49e7911eccbe0baa41))

### Features

- **AutocompleteE:** Embolden filter value ([1e1880e](https://github.com/Royal-Navy/design-system/commit/1e1880eece87c341c39d219fa6468a8940d6b99c))

# [2.75.0](https://github.com/Royal-Navy/design-system/compare/2.74.0...2.75.0) (2022-01-14)

### Features

- **Dialog:** Move cancel button to secondary position ([c268edc](https://github.com/Royal-Navy/design-system/commit/c268edc8861a5356d01bd7e4a0db61afa3e78aa7))

# [2.74.0](https://github.com/Royal-Navy/design-system/compare/2.73.0...2.74.0) (2022-01-13)

### Features

- **Breadcrumbs:** Supplement interface with `href` and children ([fd710d8](https://github.com/Royal-Navy/design-system/commit/fd710d89bc7de1f7bcdf2c0fa49619f5c1a5ed1b))

# [2.73.0](https://github.com/Royal-Navy/design-system/compare/2.72.4...2.73.0) (2022-01-12)

### Bug Fixes

- **NumberInputE:** Improve handling of invalid input ([54e8eca](https://github.com/Royal-Navy/design-system/commit/54e8eca5ab078dbde1e5c10fcd5c659f497e3d14))

### Features

- **Autocomplete:** Add component ([420ddca](https://github.com/Royal-Navy/design-system/commit/420ddca27ad57240365b703ad729946dfe2be2ec))

## [2.72.4](https://github.com/Royal-Navy/design-system/compare/2.72.3...2.72.4) (2022-01-11)

**Note:** Version bump only for package moduk-design-system

## [2.72.3](https://github.com/Royal-Navy/design-system/compare/2.72.2...2.72.3) (2022-01-07)

**Note:** Version bump only for package moduk-design-system

## [2.72.2](https://github.com/Royal-Navy/design-system/compare/2.72.1...2.72.2) (2022-01-06)

**Note:** Version bump only for package moduk-design-system

## [2.72.1](https://github.com/Royal-Navy/design-system/compare/2.72.0...2.72.1) (2022-01-05)

**Note:** Version bump only for package moduk-design-system

# [2.72.0](https://github.com/Royal-Navy/design-system/compare/2.71.1...2.72.0) (2021-12-22)

### Bug Fixes

- **NumberInputE:** Invoke `canCommit` when stepping values ([032b165](https://github.com/Royal-Navy/design-system/commit/032b165cc004347c7dae0b25e5758987e384f7d4))

### Features

- **NumberInputE:** Enable stepping of floats ([faea396](https://github.com/Royal-Navy/design-system/commit/faea3968b12d0976365bacecf2cb66d00b31f497))

### Reverts

- **Deps:** Resolve security alerts and update SVGR ([745bfac](https://github.com/Royal-Navy/design-system/commit/745bface92dd7bafc47034f84b050a18a41ce1a7))

## [2.71.1](https://github.com/Royal-Navy/design-system/compare/2.71.0...2.71.1) (2021-12-21)

**Note:** Version bump only for package moduk-design-system

# [2.71.0](https://github.com/Royal-Navy/design-system/compare/2.70.0...2.71.0) (2021-12-20)

### Bug Fixes

- **InlineButtons:** Don't hide button left border when disabled ([ac3cb14](https://github.com/Royal-Navy/design-system/commit/ac3cb14c8c281faa314377a4646cb3c4050b7eb7))
- **SelectE:** Add drop shadow ([2652003](https://github.com/Royal-Navy/design-system/commit/2652003f546b026bdb48ae5e1181d5d7ddc21906))
- **StyledOuterWrapper:** Fix height and label alignment problems ([85c4586](https://github.com/Royal-Navy/design-system/commit/85c45869ba0234437b28dfe8fa3c4754e364a927))

### Features

- **SelectE:** Add ability to type ([01a3606](https://github.com/Royal-Navy/design-system/commit/01a36069a3d9e11687efb544da2aa632290c7e77))

# [2.70.0](https://github.com/Royal-Navy/design-system/compare/2.69.1...2.70.0) (2021-12-17)

### Bug Fixes

- **CRATemplate:** Add support for CRA v5 and npm v8 ([d89321a](https://github.com/Royal-Navy/design-system/commit/d89321a0009a2b9bc7bb63e824d89d48abdbb8ce))
- **CRATemplate:** Fix lint command ([10950ec](https://github.com/Royal-Navy/design-system/commit/10950ec1639609930a537ad7b66dcab7e1316239))
- **NumberInputE:** Remove divider positioning ([f52b95f](https://github.com/Royal-Navy/design-system/commit/f52b95f157002e65711ad733e27f9d8bdd45973d))
- **ReactComponentLibrary:** Make Formik a peer dependency ([7cd742f](https://github.com/Royal-Navy/design-system/commit/7cd742f8c47238b8e596cf683681fa9b8efec3fd))

### Features

- **CRATemplate:** Remove dependency on @royalnavy/css-framework ([b4d88cc](https://github.com/Royal-Navy/design-system/commit/b4d88ccec0caf3316d79903dc4bdefdb8941d71d))

## [2.69.1](https://github.com/Royal-Navy/design-system/compare/2.69.0...2.69.1) (2021-12-15)

**Note:** Version bump only for package moduk-design-system

# [2.69.0](https://github.com/Royal-Navy/design-system/compare/2.68.1...2.69.0) (2021-12-13)

### Bug Fixes

- **DatePickerE:** Close picker when input focused ([0b73569](https://github.com/Royal-Navy/design-system/commit/0b7356968c1b52b710a1fb716ec2b10a08ec5251))
- **Fieldset:** Improve styling in IE11 ([f44ecf1](https://github.com/Royal-Navy/design-system/commit/f44ecf17e4a9b740982ff27b6611d8a4efdb591e))
- **Helpers:** Make `isFirefox` helper node safe ([2e3268b](https://github.com/Royal-Navy/design-system/commit/2e3268bec5b1c1a19e7078bf3bc4d3310f024e6d))
- **Select:** Correct label positioning ([0d7c83c](https://github.com/Royal-Navy/design-system/commit/0d7c83c9168a123bdf794167bb0bca483cab2581))

### Features

- **DatePickerE:** Don't select all text on mouse focus ([563e0fa](https://github.com/Royal-Navy/design-system/commit/563e0faf6baf11a1828351e492884295d244964d))
- **DatePickerE:** Preserve invalid typed dates ([bad6d69](https://github.com/Royal-Navy/design-system/commit/bad6d69b216f80c4c6ef91d20604bf2628d3cea6))
- **ESLintConfigReact:** Ignore unused variables starting with \_ ([e26b158](https://github.com/Royal-Navy/design-system/commit/e26b15831e27887c2cea10027898de88885e5adf))

## [2.68.1](https://github.com/Royal-Navy/design-system/compare/2.68.0...2.68.1) (2021-12-13)

### Reverts

- Revert "refactor(IconLibrary): Set `fill` to `currentColor`" ([b886507](https://github.com/Royal-Navy/design-system/commit/b8865079004974bc7de5c336c691d5a4d799f86b))

# [2.68.0](https://github.com/Royal-Navy/design-system/compare/2.67.1...2.68.0) (2021-12-10)

### Bug Fixes

- **NumberInputE:** Sanitize input before invoking `parseInt` ([2c0e7ef](https://github.com/Royal-Navy/design-system/commit/2c0e7ef813998d194d62310b13eb97f3668a944b))
- **SelectE:** Move border ([37fdf84](https://github.com/Royal-Navy/design-system/commit/37fdf84fb3b18c16ff3f93b158e9f57d994f6a31))
- **SelectE:** Update option font size ([6fd878c](https://github.com/Royal-Navy/design-system/commit/6fd878cfa02b1b03b8f04b9e5d5a45df8d93486b))

### Features

- **RangeSliderE:** Adjust handle z-index on focus ([65443d0](https://github.com/Royal-Navy/design-system/commit/65443d0c6b4b95e63e43058565467e5588cd6c7c))
- **RangeSliderE:** Adjust threshold styling ([5421007](https://github.com/Royal-Navy/design-system/commit/5421007beeec703751316e4733b8c64086edc0ef))
- **RangeSliderE:** Update multiple handle behaviour ([77a518e](https://github.com/Royal-Navy/design-system/commit/77a518ea0a6a4db4b174377192b0239a58f8aa10))
- **SelectE:** Add badges ([a565608](https://github.com/Royal-Navy/design-system/commit/a565608f9fd2669daa3cab7713558cdf853866ff))
- **SelectE:** Add clear button ([374e89e](https://github.com/Royal-Navy/design-system/commit/374e89eb62400df720ecaf9e2637e7b3de2c253a))
- **SelectE:** Add icons ([e3d4db8](https://github.com/Royal-Navy/design-system/commit/e3d4db80313ea363f9048fdb5e059fd4230f65cb))

## [2.67.1](https://github.com/Royal-Navy/design-system/compare/2.67.0...2.67.1) (2021-12-09)

### Bug Fixes

- **Timeline:** Update scale index condition ([168a02a](https://github.com/Royal-Navy/design-system/commit/168a02aa3234569b2dc396cd5a73846f34e131fa))

# [2.67.0](https://github.com/Royal-Navy/design-system/compare/2.66.0...2.67.0) (2021-12-08)

### Bug Fixes

- **DatePickerE:** Drop value prop passed by Formik ([a5bdb12](https://github.com/Royal-Navy/design-system/commit/a5bdb12c159d1da77436e48c70e0c8ae321b10e4))
- **NumberInputE:** Add pointer to buttons ([3ae4654](https://github.com/Royal-Navy/design-system/commit/3ae4654934bed0593747b98322f915332f01ff1e))
- **TextInputE:** Correct label position when shrunk ([1e0f80f](https://github.com/Royal-Navy/design-system/commit/1e0f80fde7580560fc7c8fa0255367acbb99687a))

### Features

- **DatePickerE:** Add additional stories ([fb9e5c5](https://github.com/Royal-Navy/design-system/commit/fb9e5c5473b183a71d87f32d14c1eae72ce3c111))
- **DatePickerE:** Adjust placeholder and opening behaviour ([28ede47](https://github.com/Royal-Navy/design-system/commit/28ede47ac5ada669c449b9e1cff88b805d3986be))
- **DatePickerE:** Close picker on escape ([4771a5e](https://github.com/Royal-Navy/design-system/commit/4771a5ec4f3bfc48c87aaf500cdd5313b0d1dbcd))
- **DatePickerE:** Focus open/close button when day picker is closed ([86d4a65](https://github.com/Royal-Navy/design-system/commit/86d4a65731277bd72d45b2e8e4fcf4248c36e42e))
- **DatePickerE:** Memoise more IDs ([2123094](https://github.com/Royal-Navy/design-system/commit/212309461df2b3ac0f3df0bca4842774659fd98c))
- **DatePickerE:** Reuse TextInputE partials ([d93c630](https://github.com/Royal-Navy/design-system/commit/d93c63047d023ddb36872a9cad4e326fef8ecd6e))
- **DatePickerE:** Update floating box styling and positioning ([68880d0](https://github.com/Royal-Navy/design-system/commit/68880d0b2473da74af4384e489f4fbaa429cc4ed))
- **DatePickerE:** Update range behaviour and styling ([8e89f76](https://github.com/Royal-Navy/design-system/commit/8e89f766ddbad4258d598ee6ffbeaa185161d811))
- **DatePickerE:** Update styling of input control and day picker ([1a6e5b1](https://github.com/Royal-Navy/design-system/commit/1a6e5b1e95567207720e812f53553698c2d51f13))
- **SelectE:** Add ability to disable ([57f016f](https://github.com/Royal-Navy/design-system/commit/57f016fb1545544c05ec65322aa351c47c73c760))
- **SelectE:** Add ability to set value ([85547d4](https://github.com/Royal-Navy/design-system/commit/85547d4f9b3ba0f90674b29055d33e87a82cd157))
- **SelectE:** Add component ([781d794](https://github.com/Royal-Navy/design-system/commit/781d794a766515c5988f977600f4d96ca68d595e))
- **SelectE:** Add error state ([1de0b8d](https://github.com/Royal-Navy/design-system/commit/1de0b8db732a8f28cbf384da631b8167f57113f0))

# [2.66.0](https://github.com/Royal-Navy/design-system/compare/2.65.1...2.66.0) (2021-12-06)

### Bug Fixes

- **RangeSliderE:** Add ability to extend range via click ([66b1a60](https://github.com/Royal-Navy/design-system/commit/66b1a6096c478deeaea285e51ec7ceaaeb761f2b))
- **RangeSliderE:** Focus handle when clicking label and track ([0b50730](https://github.com/Royal-Navy/design-system/commit/0b5073025b86180500991bd543de4d1feb7c2cdc))

### Features

- **RangeSliderE:** Add and expose base implementation ([0c39100](https://github.com/Royal-Navy/design-system/commit/0c391001325fd51f8972edf061cb5c466ecd4fbb))
- **RangeSliderE:** Make markers optional ([6eb79ab](https://github.com/Royal-Navy/design-system/commit/6eb79ab055f3e9f90980f7112ef08b7148f4d8b6))
- **RangeSliderE:** Remove deprecated percentage display ([5859ac5](https://github.com/Royal-Navy/design-system/commit/5859ac57abf76251ad42a5ea8efbaaf3f0a118e3))
- **RangeSliderE:** Style according to spec ([87f92de](https://github.com/Royal-Navy/design-system/commit/87f92de53314ed7e02e8503c1f95360bd88194af))

### Performance Improvements

- **RangeSliderE:** Memoize some calculations ([81fdaba](https://github.com/Royal-Navy/design-system/commit/81fdaba5da9bc28f9fc056788d0dec38744e1959))

## [2.65.1](https://github.com/Royal-Navy/design-system/compare/2.65.0...2.65.1) (2021-12-02)

**Note:** Version bump only for package moduk-design-system

# [2.65.0](https://github.com/Royal-Navy/design-system/compare/2.64.2...2.65.0) (2021-12-01)

### Features

- **FloatingBox:** Integrate with DatePickerE ([1f6e87a](https://github.com/Royal-Navy/design-system/commit/1f6e87aa3ae05a73a451cdc18b8dcc17033bb670))

### Reverts

- Revert "build(Storybook): Show Styled Components displayName for BABEL_ENV test" ([d9a1798](https://github.com/Royal-Navy/design-system/commit/d9a1798aa2c96b3a03ab3f66c7d06fadbd6443da))

## [2.64.2](https://github.com/Royal-Navy/design-system/compare/2.64.1...2.64.2) (2021-11-30)

### Bug Fixes

- **CheckboxE:** Set Formik `initialTouched` and use Template bind ([2968c11](https://github.com/Royal-Navy/design-system/commit/2968c1163e2854c7e6f97b68be2f717860c8c90e))
- **DatePickerE:** Reopen picker on correct date ([3973859](https://github.com/Royal-Navy/design-system/commit/39738593ee4c163dc714c91b9c4f44b463655039))
- **Fieldset:** Resolve isInvalid styling for `CheckboxE` and `RadioE` ([2af7bd4](https://github.com/Royal-Navy/design-system/commit/2af7bd4b6dcbf9a8219d2d97ea8839b09ecee4fc))
- **RadioE:** Set Formik `initialTouched` and use Template bind ([893c90f](https://github.com/Royal-Navy/design-system/commit/893c90f3195593ae46cad2f3a4ce741c4bc5d1e8))

## [2.64.1](https://github.com/Royal-Navy/design-system/compare/2.64.0...2.64.1) (2021-11-29)

### Bug Fixes

- **StyledOuterWrapper:** Add disabled state cursor style ([2e045b9](https://github.com/Royal-Navy/design-system/commit/2e045b996edf654358253df600afc8bc4135b0b4))
- **TextAreaE:** Change incorrect disabled state label style ([c6b1fc7](https://github.com/Royal-Navy/design-system/commit/c6b1fc7deb0409fc9972d26e0129ff5a8a628993))

# [2.64.0](https://github.com/Royal-Navy/design-system/compare/2.63.9...2.64.0) (2021-11-26)

### Bug Fixes

- **CSSFramework:** Resolve broken stylelint ([dd71dbd](https://github.com/Royal-Navy/design-system/commit/dd71dbd4228ef32ee8681bddc4fbcfbb57605fb9))

### Features

- **DatePickerE:** Create component as fork of DatePicker ([9f29d46](https://github.com/Royal-Navy/design-system/commit/9f29d4672912d1b5ad533834981fa98cdad5315b))
- **DatePickerE:** Memoise ID and remove deprecated DatePickerPlacement ([47f8fad](https://github.com/Royal-Navy/design-system/commit/47f8fad2e13f47eb36c29337234e1e1015fbc4f8))
- **DatePickerE:** Remove deprecated value prop and incorrect spread ([0d5ae64](https://github.com/Royal-Navy/design-system/commit/0d5ae6487fce3a7d7738d30f2f0eb032c9da89f4))
- **DatePickerE:** Tidy up stories ([9db8129](https://github.com/Royal-Navy/design-system/commit/9db8129ef4c4522e8c26a653755e7cfa671b945d))
- **ESLintConfigReact:** Declare support for ESLint 8 ([6f2a064](https://github.com/Royal-Navy/design-system/commit/6f2a0641ce499275810d1c511c3639526aa2d853))

## [2.63.9](https://github.com/Royal-Navy/design-system/compare/2.63.8...2.63.9) (2021-11-24)

### Bug Fixes

- **Timeline:** Log invalid `endDate` to console ([a4cf137](https://github.com/Royal-Navy/design-system/commit/a4cf1370bbce1ce57b2bc466744d3741e6ecb5ea))
- **Timeline:** Use date control for stories ([042a457](https://github.com/Royal-Navy/design-system/commit/042a457c160ff9f1f5249ca5007e8e0b1cb91141))

## [2.63.8](https://github.com/Royal-Navy/design-system/compare/2.63.7...2.63.8) (2021-11-23)

**Note:** Version bump only for package moduk-design-system

## [2.63.7](https://github.com/Royal-Navy/design-system/compare/2.63.6...2.63.7) (2021-11-19)

**Note:** Version bump only for package moduk-design-system

## [2.63.6](https://github.com/Royal-Navy/design-system/compare/2.63.5...2.63.6) (2021-11-18)

### Bug Fixes

- **Storybook:** Resolve storybook docs styling in Firefox ([6699b5a](https://github.com/Royal-Navy/design-system/commit/6699b5a89430b3e8ff524f0b8a848921459606d7))

## [2.63.5](https://github.com/Royal-Navy/design-system/compare/2.63.4...2.63.5) (2021-11-17)

**Note:** Version bump only for package moduk-design-system

## [2.63.4](https://github.com/Royal-Navy/design-system/compare/2.63.3...2.63.4) (2021-11-16)

**Note:** Version bump only for package moduk-design-system

## [2.63.3](https://github.com/Royal-Navy/design-system/compare/2.63.2...2.63.3) (2021-11-12)

**Note:** Version bump only for package moduk-design-system

## [2.63.2](https://github.com/Royal-Navy/design-system/compare/2.63.1...2.63.2) (2021-11-09)

**Note:** Version bump only for package moduk-design-system

## [2.63.1](https://github.com/Royal-Navy/design-system/compare/2.63.0...2.63.1) (2021-11-08)

### Bug Fixes

- **DatePicker:** Fix date validation when using custom date format ([cd744e2](https://github.com/Royal-Navy/design-system/commit/cd744e2108d5609272c3c01cf8a542043bb617b1))

# [2.63.0](https://github.com/Royal-Navy/design-system/compare/2.62.0...2.63.0) (2021-11-04)

### Bug Fixes

- **Modal:** Fix Chromatic snaphots on IE11 ([5e66257](https://github.com/Royal-Navy/design-system/commit/5e66257e573291bcdaf916fdb0cb44267bbbe013))
- **Modal:** Fix layout in IE11 when no tertiary button ([2116e5d](https://github.com/Royal-Navy/design-system/commit/2116e5d836d12bb37d73a7b219eeb4b1556b0af5))
- **Modal:** Fix spacing between buttons in mobile layout ([0a1350d](https://github.com/Royal-Navy/design-system/commit/0a1350dd625ecb992acd14bddae2e22c286b751f))

### Features

- **Forms:** Add SwitchE to examples ([173654a](https://github.com/Royal-Navy/design-system/commit/173654ab3112f3f4aa5d9ed0412ec66744e774ad))
- **SwitchE:** Create new component ([fd900b4](https://github.com/Royal-Navy/design-system/commit/fd900b4eeaf887a37902bf8100a8b3cd752cf36f))

# [2.62.0](https://github.com/Royal-Navy/design-system/compare/2.61.0...2.62.0) (2021-11-03)

### Bug Fixes

- **DatePicker:** Fix rule of hooks linting errors ([42fb729](https://github.com/Royal-Navy/design-system/commit/42fb729c1d94ba544dda50e3489b640158e9478a))
- **Hooks:** Fix useDocumentClick rule of hook violations ([b79dede](https://github.com/Royal-Navy/design-system/commit/b79dede9ce24082e0aa507ed3809439257d424e8))
- **NumberInput:** Fix rule of hooks linting errors ([83647eb](https://github.com/Royal-Navy/design-system/commit/83647eb75a87b0673d609143de01d8754cdd2468))
- **Timeline:** Fix rule of hook violations in TimelineProvider ([5bdec93](https://github.com/Royal-Navy/design-system/commit/5bdec93cd1d5e99c6a1754f4aa9b833ac4d98f88))
- **Timeline:** Fix rule of hook violations in useTimelineRowContent ([0074b45](https://github.com/Royal-Navy/design-system/commit/0074b457bbf5949af010935d4d8afdbd9f54db6a))
- **Timeline:** Fix rule of hook violations in useTimelineWidth ([a62edc2](https://github.com/Royal-Navy/design-system/commit/a62edc26d826c3754c93db9fd4f53a7816c8d9b9))
- **Timeline:** Fix rule of hook violations in useTimelineZoom ([ed75582](https://github.com/Royal-Navy/design-system/commit/ed7558287866ad8d3bd72955bc5befdfcdf358a4))

### Features

- **ESLintConfigReact:** Enable rule of hook rules ([7ea0408](https://github.com/Royal-Navy/design-system/commit/7ea0408cedadbdb95bd74957795afcedfa7ed49c))
- **NumberInputE:** Add component ([efe032d](https://github.com/Royal-Navy/design-system/commit/efe032d78e3461140586be0abb2fb9d6bb1d0a44))
- **NumberInputE:** Update to v3 design ([69d9fb6](https://github.com/Royal-Navy/design-system/commit/69d9fb6fe114f0024709704e82efa0bbbe3161f1))
- **TextInputE:** Add condensed styles ([4f29e48](https://github.com/Royal-Navy/design-system/commit/4f29e480a1ab82276ce9d3d8386c0eefd7884c17))

# [2.61.0](https://github.com/Royal-Navy/design-system/compare/2.60.0...2.61.0) (2021-11-02)

### Features

- **ButtonE:** Add loading state and isLoading prop ([016f893](https://github.com/Royal-Navy/design-system/commit/016f893736951b8705761919532dd0ee9b3f8590))
- **ButtonE:** Create component based on Button ([a9ff79a](https://github.com/Royal-Navy/design-system/commit/a9ff79ad5eb18815fb61879070701324347fcc69))
- **ButtonE:** Remove blur on click behaviour ([2d1e8f7](https://github.com/Royal-Navy/design-system/commit/2d1e8f7eda6968a4ffcfe24a1cc41c0148a4dcdb))
- **ButtonE:** Update styling based on forms v3 spec ([e0f519c](https://github.com/Royal-Navy/design-system/commit/e0f519c40fea76d26a7e0005af84c4c5bfb5fdda))
- **Forms:** Update form examples to use ButtonE ([0cbddb2](https://github.com/Royal-Navy/design-system/commit/0cbddb229926176bdae5997eaea9ccc5a9a1d18f))

# [2.60.0](https://github.com/Royal-Navy/design-system/compare/2.59.18...2.60.0) (2021-10-27)

### Bug Fixes

- **Fieldset:** Style checkbox and radio groups ([0e172dc](https://github.com/Royal-Navy/design-system/commit/0e172dc018c38389fe45af95df7f874fb6c31fa7))
- **Firefox:** Ignore pointer events for `CheckboxE` and `RadioE` label ([6a8ba52](https://github.com/Royal-Navy/design-system/commit/6a8ba5297aaba90aa22c3958b0c0d8f2a645a5b7))
- **Forms:** Enable forwardRef for experimental components ([1cef9ed](https://github.com/Royal-Navy/design-system/commit/1cef9ed460d926f174816b297f8319bdeb1bd12f))
- **Helpers:** Add some missing return types ([7fd1a71](https://github.com/Royal-Navy/design-system/commit/7fd1a71a2506092e26d73c43acdb114850c2018f))

### Features

- **Forms:** Add Formik example ([912da5f](https://github.com/Royal-Navy/design-system/commit/912da5ffcb0bcd6ad65ce72b481dea1e8c276569))
- **Forms:** Add react-hook-form example ([6f1c875](https://github.com/Royal-Navy/design-system/commit/6f1c8756a40a82183471239b83773c92b30240c7))

## [2.59.18](https://github.com/Royal-Navy/design-system/compare/2.59.17...2.59.18) (2021-10-26)

### Performance Improvements

- **Timeline:** Add memo context and Timeline headers comp ([304faff](https://github.com/Royal-Navy/design-system/commit/304faffe452da7077fc800e1c6698933ae0a518d))

## [2.59.17](https://github.com/Royal-Navy/design-system/compare/2.59.16...2.59.17) (2021-10-25)

### Bug Fixes

- **Modal:** Update `overflow-y` to be `auto` ([27a7fa0](https://github.com/Royal-Navy/design-system/commit/27a7fa0036c5534cd68baada80c9d08e89525bcb))

## [2.59.16](https://github.com/Royal-Navy/design-system/compare/2.59.15...2.59.16) (2021-10-21)

**Note:** Version bump only for package moduk-design-system

## [2.59.15](https://github.com/Royal-Navy/design-system/compare/2.59.14...2.59.15) (2021-10-20)

### Bug Fixes

- **DesignTokens:** Update danger 700 colour ([4cd6e81](https://github.com/Royal-Navy/design-system/commit/4cd6e815e388ed234a47e9bfeac5d6bad2f94ef9)), closes [#1929](https://github.com/Royal-Navy/design-system/issues/1929)
- **ReactComponentLibrary:** Add some missing exports ([5f12758](https://github.com/Royal-Navy/design-system/commit/5f127584f3b951e3291818a4b215bce00364535f))

## [2.59.14](https://github.com/Royal-Navy/design-system/compare/2.59.13...2.59.14) (2021-10-19)

### Bug Fixes

- **DatePicker:** Allow update from side effect ([f961497](https://github.com/Royal-Navy/design-system/commit/f96149758f4e920f1d74ec6cfc0c2feb8082728b))
- **Sidebar:** Maintain static `Sheet` ID ([3d3e02f](https://github.com/Royal-Navy/design-system/commit/3d3e02f2f689fd174349c5494c98792bc3253999))
- **Timeline:** Handle `startDate` side effect ([08d7c92](https://github.com/Royal-Navy/design-system/commit/08d7c92f9188fa846ae64d2ad6cd01accb9c5624))

## [2.59.13](https://github.com/Royal-Navy/design-system/compare/2.59.12...2.59.13) (2021-10-15)

### Reverts

- Revert "docs(README): Add migration notice to READMEs" ([57accba](https://github.com/Royal-Navy/design-system/commit/57accba4d282dad229509ec8c8a792b59f2bab8b))

## [2.59.12](https://github.com/Royal-Navy/design-system/compare/2.59.11...2.59.12) (2021-10-14)

**Note:** Version bump only for package moduk-design-system

## [2.59.11](https://github.com/Royal-Navy/design-system/compare/2.59.10...2.59.11) (2021-09-21)

**Note:** Version bump only for package royal-navy-design-system

## [2.59.10](https://github.com/Royal-Navy/design-system/compare/2.59.9...2.59.10) (2021-09-17)

**Note:** Version bump only for package royal-navy-design-system

## [2.59.9](https://github.com/Royal-Navy/design-system/compare/2.59.8...2.59.9) (2021-09-16)

**Note:** Version bump only for package royal-navy-design-system

## [2.59.8](https://github.com/Royal-Navy/design-system/compare/2.59.7...2.59.8) (2021-08-02)

**Note:** Version bump only for package royal-navy-design-system

## [2.59.7](https://github.com/Royal-Navy/design-system/compare/2.59.6...2.59.7) (2021-07-27)

**Note:** Version bump only for package royal-navy-design-system

## [2.59.6](https://github.com/Royal-Navy/design-system/compare/2.59.5...2.59.6) (2021-07-21)

### Bug Fixes

- **Hooks:** Add some missing exports ([9a66fec](https://github.com/Royal-Navy/design-system/commit/9a66fecfc172e07a561beb4caeabd369bc70f888))

## [2.59.5](https://github.com/Royal-Navy/design-system/compare/2.59.4...2.59.5) (2021-07-20)

**Note:** Version bump only for package royal-navy-design-system

## [2.59.4](https://github.com/Royal-Navy/design-system/compare/2.59.3...2.59.4) (2021-07-16)

### Bug Fixes

- **Timeline:** Disregard time for last day ([8705dd5](https://github.com/Royal-Navy/design-system/commit/8705dd56822cf6ca739df10a4a3ea0f3852366e1))

## [2.59.3](https://github.com/Royal-Navy/design-system/compare/2.59.2...2.59.3) (2021-07-14)

### Bug Fixes

- **Helpers:** Handle non existent `window` object gracefully ([c2c458e](https://github.com/Royal-Navy/design-system/commit/c2c458ecf0c23218a5f86b0c8574b403886a677d))

## [2.59.2](https://github.com/Royal-Navy/design-system/compare/2.59.1...2.59.2) (2021-07-14)

### Bug Fixes

- **Select:** Set selected option with side effect ([8e44a18](https://github.com/Royal-Navy/design-system/commit/8e44a186f8d68f9a95f4caf40ef9707611a703f3))
- **Storybook:** Add New Relic only in Netlify ([c68489c](https://github.com/Royal-Navy/design-system/commit/c68489c12e499d38a3f1765dec2d94d577834470))

## [2.59.1](https://github.com/Royal-Navy/design-system/compare/2.59.0...2.59.1) (2021-07-13)

**Note:** Version bump only for package royal-navy-design-system

# [2.59.0](https://github.com/Royal-Navy/design-system/compare/2.58.0...2.59.0) (2021-07-09)

### Features

- **DocsSite:** Update `Get started` ([08a40cb](https://github.com/Royal-Navy/design-system/commit/08a40cb373cf2608887db0cb2f18c8f11074667f))

# [2.58.0](https://github.com/Royal-Navy/design-system/compare/2.57.0...2.58.0) (2021-07-09)

### Bug Fixes

- **FormikGroup:** Apply `Fieldset` to children ([c0afb21](https://github.com/Royal-Navy/design-system/commit/c0afb21431f1ddfdd795592257aceb56721db715))

### Features

- **CheckboxE:** Adjust styling to match new design ([8115068](https://github.com/Royal-Navy/design-system/commit/811506871c696d35d67cb126781818c0cad1fe56))
- **CheckboxE:** Create base component ([5274519](https://github.com/Royal-Navy/design-system/commit/527451958edfed6e7cbae56f710328ded097782f))
- **Fieldset:** Create base component ([daa9633](https://github.com/Royal-Navy/design-system/commit/daa9633c25fc746a2db984c3487f787117086180))
- **RadioE:** Add base implementation and style ([1aaddf5](https://github.com/Royal-Navy/design-system/commit/1aaddf516b65f9b683a204318ba5d24d929a1985))

# [2.57.0](https://github.com/Royal-Navy/design-system/compare/2.56.0...2.57.0) (2021-07-02)

### Bug Fixes

- **FloatingBox:** Handle `isVisible` using `Transition` ([125ba37](https://github.com/Royal-Navy/design-system/commit/125ba373d0ca40c018df5af8f2b50c9c7595c1f3))
- **Storybook:** Add more specific actions ([5ec5c47](https://github.com/Royal-Navy/design-system/commit/5ec5c4731e81eff633a2d712a452575bde049854))
- **TextArea:** Move `padding-top` to wrapper ([7a507a0](https://github.com/Royal-Navy/design-system/commit/7a507a055918d0b5e4e168191d8cc66d035a373b))

### Features

- **TextAreaE:** Create component ([65bd360](https://github.com/Royal-Navy/design-system/commit/65bd36054a36c95002d37ca1926b6f8fcd179fb5))

# [2.56.0](https://github.com/Royal-Navy/design-system/compare/2.55.1...2.56.0) (2021-06-29)

### Features

- **StyledComponents:** Add design token theming ([4d71de4](https://github.com/Royal-Navy/design-system/commit/4d71de494af534120094a9ab9723ce4037c01d27))

## [2.55.1](https://github.com/Royal-Navy/design-system/compare/2.55.0...2.55.1) (2021-06-28)

**Note:** Version bump only for package royal-navy-design-system

# [2.55.0](https://github.com/Royal-Navy/design-system/compare/2.54.1...2.55.0) (2021-06-25)

### Bug Fixes

- **TextInput:** Ensure component is controlled ([dcbc92a](https://github.com/Royal-Navy/design-system/commit/dcbc92a4c998aab9633e0893b16170ef11febce9))

### Features

- **TextInputE:** Create component ([0e900fd](https://github.com/Royal-Navy/design-system/commit/0e900fd6b7b003c0eb959a74fac4ad10b5b0d639))

## [2.54.1](https://github.com/Royal-Navy/design-system/compare/2.54.0...2.54.1) (2021-06-23)

**Note:** Version bump only for package royal-navy-design-system

# [2.54.0](https://github.com/Royal-Navy/design-system/compare/2.53.2...2.54.0) (2021-06-18)

### Bug Fixes

- **DatePicker:** Close single picker on selection ([81b5cfe](https://github.com/Royal-Navy/design-system/commit/81b5cfe8611a9d3736c13fddfbd5f5ff56928b7e))
- **DatePicker:** Resolve tab order issues ([1408b5d](https://github.com/Royal-Navy/design-system/commit/1408b5da89753248479ee12d91dfbd8eb42ef6f5))

### Features

- **FloatingBox:** Add open close transition ([11df104](https://github.com/Royal-Navy/design-system/commit/11df104a47914962be7b36d8c923a0bec8bce8d2))

## [2.53.2](https://github.com/Royal-Navy/design-system/compare/2.53.1...2.53.2) (2021-06-16)

### Bug Fixes

- **DocsSite:** Adjust top-level navigation order ([993a00c](https://github.com/Royal-Navy/design-system/commit/993a00c6279674c1e9dcb6845d8d7539edc2fdc8))

## [2.53.1](https://github.com/Royal-Navy/design-system/compare/2.53.0...2.53.1) (2021-06-14)

**Note:** Version bump only for package royal-navy-design-system

# [2.53.0](https://github.com/Royal-Navy/design-system/compare/2.52.1...2.53.0) (2021-06-11)

### Features

- **Hooks:** Expose `useFloatingElement` for positioning ([44b8f54](https://github.com/Royal-Navy/design-system/commit/44b8f54a2f1c6e6eedc8c25cbf37b0566ab99556))
- **Select:** Add ability to remove clear button ([e95c0c8](https://github.com/Royal-Navy/design-system/commit/e95c0c813d654130f3604b2d1f0b423b0d14337c))

### Performance Improvements

- **NewRelic:** Remove script tags included in error ([cf3f881](https://github.com/Royal-Navy/design-system/commit/cf3f881c1f34abc1f9b6f4d81ad39cd3584b03f1))

## [2.52.1](https://github.com/Royal-Navy/design-system/compare/2.52.0...2.52.1) (2021-06-10)

**Note:** Version bump only for package royal-navy-design-system

# [2.52.0](https://github.com/Royal-Navy/design-system/compare/2.51.3...2.52.0) (2021-06-09)

### Bug Fixes

- **DatePicker:** Remove check for range ([e05b476](https://github.com/Royal-Navy/design-system/commit/e05b476b13d13b300f88a9bb2398ee445997386b))
- **Select:** Allow clear outside component ([0038700](https://github.com/Royal-Navy/design-system/commit/003870072d290a5553f0557ccc7c90a573cf8332))

### Features

- **Timeline:** Expose hooks for consumers ([b420493](https://github.com/Royal-Navy/design-system/commit/b4204935f4516ec1da6fc107b55c4fbda49344dc))

### Performance Improvements

- **NewRelic:** Add docs-site tracking tag ([65658d9](https://github.com/Royal-Navy/design-system/commit/65658d9134f2145c27fc010a7f7461a3fdb385ba))
- **NewRelic:** Add Storybook tracking tag ([c073138](https://github.com/Royal-Navy/design-system/commit/c0731382eb33c709cc08bbfd4441850c36ceb450))

## [2.51.3](https://github.com/Royal-Navy/design-system/compare/2.51.2...2.51.3) (2021-06-08)

**Note:** Version bump only for package royal-navy-design-system

## [2.51.2](https://github.com/Royal-Navy/design-system/compare/2.51.1...2.51.2) (2021-06-03)

### Bug Fixes

- **ReactComponentLibrary:** Do not bundle fonts package ([81e8a26](https://github.com/Royal-Navy/design-system/commit/81e8a26e9ff6b145c975e0a9db19e6b733b9082c))
- **Timeline:** Make rows accessible when scaling ([ff0c7ab](https://github.com/Royal-Navy/design-system/commit/ff0c7abade64726617dab3f3c46e1199a699ded0))

## [2.51.1](https://github.com/Royal-Navy/design-system/compare/2.51.0...2.51.1) (2021-06-02)

### Bug Fixes

- **SidebarE:** Resolve `Sheet` positioning issues ([42a7643](https://github.com/Royal-Navy/design-system/commit/42a7643004e3bc51e4dfaf12295d9fc2290f3aba))

# [2.51.0](https://github.com/Royal-Navy/design-system/compare/2.50.1...2.51.0) (2021-05-26)

### Bug Fixes

- **CRATemplateRoyalNavy:** Set `SKIP_PREFLIGHT_CHECK` env var ([4eb7f9d](https://github.com/Royal-Navy/design-system/commit/4eb7f9d9099f10229244c8fc0b1819a9dec9e19a))

### Features

- **CRATemplateRoyalNavy:** Use styled-components over SASS ([3d732a7](https://github.com/Royal-Navy/design-system/commit/3d732a77b36042db5929caf53e25bd2455bb621e))
- **StyledComponents:** Create `GlobalStyleProvider` ([1daaa95](https://github.com/Royal-Navy/design-system/commit/1daaa95afe40b73ed16cc08f29412784e81d60bf))

## [2.50.1](https://github.com/Royal-Navy/design-system/compare/2.50.0...2.50.1) (2021-05-25)

### Bug Fixes

- **DatePicker:** Fix error state when selecting ([eecaa55](https://github.com/Royal-Navy/design-system/commit/eecaa55bc08828768e839123c1f80940cf176b64))
- **Modal:** Set `max-height` and `overflow-y` ([ba55ee6](https://github.com/Royal-Navy/design-system/commit/ba55ee68551407a2ea604cd020a771cda3b86b45))

# [2.50.0](https://github.com/Royal-Navy/design-system/compare/2.49.2...2.50.0) (2021-05-24)

### Bug Fixes

- **SidebarE:** Adjust expanded state icon positioning ([bd418e4](https://github.com/Royal-Navy/design-system/commit/bd418e4a6026fe5dc7b45e99e87681c10bc975f5))

### Features

- **SidebarE:** Add ability to set initial `isOpen` state ([222e61f](https://github.com/Royal-Navy/design-system/commit/222e61ff601d81f0d44ec6c04583816ed021b449))

## [2.49.2](https://github.com/Royal-Navy/design-system/compare/2.49.1...2.49.2) (2021-05-18)

### Bug Fixes

- **Modal:** Resolve incorrect use of ButtonGroup wrapper ([aa764fa](https://github.com/Royal-Navy/design-system/commit/aa764fa322bdda88187e0a32111f1d62f60a9ad6))
- **SidebarE:** Use explicit refs with `Transition` ([6aa14b2](https://github.com/Royal-Navy/design-system/commit/6aa14b28d1d81f1976a2aa79d6debea9f2960bb7))

## [2.49.1](https://github.com/Royal-Navy/design-system/compare/2.49.0...2.49.1) (2021-05-17)

### Bug Fixes

- **DatePicker:** Do not style `--outside` days ([57938ff](https://github.com/Royal-Navy/design-system/commit/57938fff7e6a85d50323ec5238f257e3c7b3150c))
- **DocsSite:** Remove SVG explicit width and heights ([ac25a99](https://github.com/Royal-Navy/design-system/commit/ac25a9930427c25f5ed0f771d5146dc6bafbad6d))
- **DocsSite:** Resolve mobile styling issues ([b22c3fc](https://github.com/Royal-Navy/design-system/commit/b22c3fc83b8338810a146f2c9675ac0ccdcb48eb))
- **SidebarE:** Tweak icon positioning ([265c46c](https://github.com/Royal-Navy/design-system/commit/265c46cb0212984a0ddda22d9b316784801ab13c))
- **Timeline:** Reorder documented props ([4c5bdb7](https://github.com/Royal-Navy/design-system/commit/4c5bdb725b6fe996b16d97d12cc072809f223a14))

# [2.49.0](https://github.com/Royal-Navy/design-system/compare/2.48.4...2.49.0) (2021-05-14)

### Features

- **Timeline:** Add full width capability ([1fb701d](https://github.com/Royal-Navy/design-system/commit/1fb701dc6cc4eebf1a823e70bd2403fc124e65c4))

## [2.48.4](https://github.com/Royal-Navy/design-system/compare/2.48.3...2.48.4) (2021-05-13)

**Note:** Version bump only for package royal-navy-design-system

## [2.48.3](https://github.com/Royal-Navy/design-system/compare/2.48.2...2.48.3) (2021-05-11)

### Bug Fixes

- **RangeSlider:** Respect `hasPercentage` prop ([0193510](https://github.com/Royal-Navy/design-system/commit/01935108d838c74229731a86954461786c507334))

### Reverts

- Revert "chore(Security): Bump `xmlhttprequest-ssl` via resolutions" ([5f1b9e9](https://github.com/Royal-Navy/design-system/commit/5f1b9e9d56007940b1d99ac75d4641612abd8f6e))

## [2.48.2](https://github.com/Royal-Navy/design-system/compare/2.48.1...2.48.2) (2021-05-06)

**Note:** Version bump only for package royal-navy-design-system

## [2.48.1](https://github.com/Royal-Navy/design-system/compare/2.48.0...2.48.1) (2021-04-30)

**Note:** Version bump only for package royal-navy-design-system

# [2.48.0](https://github.com/Royal-Navy/design-system/compare/2.47.3...2.48.0) (2021-04-30)

### Features

- **ContextMenu:** Add left positions ([1bffb11](https://github.com/Royal-Navy/design-system/commit/1bffb11e1d82a17438bd6705071fa1bc5009122a))

## [2.47.3](https://github.com/Royal-Navy/design-system/compare/2.47.2...2.47.3) (2021-04-28)

### Bug Fixes

- **RangeSlider:** Add missing CustomMode type ([130afec](https://github.com/Royal-Navy/design-system/commit/130afec936eecc7d65163e339864b85087032675))

## [2.47.2](https://github.com/Royal-Navy/design-system/compare/2.47.1...2.47.2) (2021-04-27)

### Bug Fixes

- **Chromatic:** Update arg name ([648d855](https://github.com/Royal-Navy/design-system/commit/648d8553c0e6424b3167649c4d4d8894f7d45be5))
- **ContextMenu:** Disable scrolling when open ([cf16502](https://github.com/Royal-Navy/design-system/commit/cf165025b8dd570a3c6829ad301a27d3ec890df0))
- **Pagination:** Set `bottom` on error ([c33428f](https://github.com/Royal-Navy/design-system/commit/c33428f2e5d38967207284b82c248ff4388208f1))
- **Timeline:** Increase threshold to display day ([de0570e](https://github.com/Royal-Navy/design-system/commit/de0570ed299cefede58a4405f3e86de14b0ad854))

## [2.47.1](https://github.com/Royal-Navy/design-system/compare/2.47.0...2.47.1) (2021-04-27)

### Bug Fixes

- **DismissibleBanner:** Resolve checkbox alignment ([69613a2](https://github.com/Royal-Navy/design-system/commit/69613a2a2a703d3c33d6e29ce2989fb820570d86))
- **FormikGroup:** Adjust legend spacing styling ([e8cb327](https://github.com/Royal-Navy/design-system/commit/e8cb327abc9c5db7e082e659ee08a7130c53fcf0))
- **Radio:** Adjust alignment and spacing ([03b18f0](https://github.com/Royal-Navy/design-system/commit/03b18f006c81dbe06469c937af19b9a153e915d3))

# [2.47.0](https://github.com/Royal-Navy/design-system/compare/2.46.1...2.47.0) (2021-04-26)

### Bug Fixes

- **Select:** Resolve input styling issue ([d8ad0af](https://github.com/Royal-Navy/design-system/commit/d8ad0af5000500a6e2d10d532c24939c0cad0f76))

### Features

- **ContextMenu:** Add design documentation ([63b463f](https://github.com/Royal-Navy/design-system/commit/63b463f162157f6e3fc3570bfea04b9041870663))
- **SidebarE:** Add design documentation ([6488828](https://github.com/Royal-Navy/design-system/commit/6488828c005523fc337626dca700c7aa4aa4765a))

## [2.46.1](https://github.com/Royal-Navy/design-system/compare/2.46.0...2.46.1) (2021-04-22)

### Bug Fixes

- **Badge:** Add missing default for variant prop ([58c625a](https://github.com/Royal-Navy/design-system/commit/58c625afdaacd55409991c3f2fb1ace5cdac7a94))
- **Timeline:** Set `endDate` if bound by dates ([b984561](https://github.com/Royal-Navy/design-system/commit/b98456129e605aabaffe2ef7b73bff5fa64cbcaf))

# [2.46.0](https://github.com/Royal-Navy/design-system/compare/2.45.0...2.46.0) (2021-04-22)

### Features

- **DatePicker:** Add ability to key date ([1349331](https://github.com/Royal-Navy/design-system/commit/13493318c32fec03bcdc7446f1fa361c37e58c94))

# [2.45.0](https://github.com/Royal-Navy/design-system/compare/2.44.1...2.45.0) (2021-04-20)

### Features

- **TabSet:** Add ability to set initial active tab ([e91a0ed](https://github.com/Royal-Navy/design-system/commit/e91a0ed1715a55450277babd6756cfc4700c8786))

## [2.44.1](https://github.com/Royal-Navy/design-system/compare/2.44.0...2.44.1) (2021-04-19)

**Note:** Version bump only for package royal-navy-design-system

# [2.44.0](https://github.com/Royal-Navy/design-system/compare/2.43.6...2.44.0) (2021-04-16)

### Bug Fixes

- **ChainIcon:** Allow setting of `color` ([0c9f7c1](https://github.com/Royal-Navy/design-system/commit/0c9f7c1e8b6d65915f9fe106ec3636b81628c965))
- **Checkbox:** Align checkmark ([1945337](https://github.com/Royal-Navy/design-system/commit/194533715a27d8aef41e0759d83d143b6a880f91))

### Features

- **Timeline:** Set `width` of rows ([7747856](https://github.com/Royal-Navy/design-system/commit/774785614458ea1341db7e384c0f3b8130e8d43a))

## [2.43.6](https://github.com/Royal-Navy/design-system/compare/2.43.5...2.43.6) (2021-04-13)

**Note:** Version bump only for package royal-navy-design-system

## [2.43.5](https://github.com/Royal-Navy/design-system/compare/2.43.4...2.43.5) (2021-04-07)

**Note:** Version bump only for package royal-navy-design-system

## [2.43.4](https://github.com/Royal-Navy/design-system/compare/2.43.3...2.43.4) (2021-04-01)

**Note:** Version bump only for package royal-navy-design-system

## [2.43.3](https://github.com/Royal-Navy/design-system/compare/2.43.2...2.43.3) (2021-03-30)

### Bug Fixes

- **DatePicker:** Monitor multiple refs ([dcbc960](https://github.com/Royal-Navy/design-system/commit/dcbc96069748c33f9ffca0f818d1e884c9625c13))

## [2.43.2](https://github.com/Royal-Navy/design-system/compare/2.43.1...2.43.2) (2021-03-29)

### Bug Fixes

- **NumberInput:** Make unit unselectable ([bb26f43](https://github.com/Royal-Navy/design-system/commit/bb26f43c28f51b8d29073bca2d2bbe2f1801cb18))
- **Timeline:** Fix width of day ([b277150](https://github.com/Royal-Navy/design-system/commit/b27715077e96eed1640899e70d7bace904920d71))

## [2.43.1](https://github.com/Royal-Navy/design-system/compare/2.43.0...2.43.1) (2021-03-25)

### Bug Fixes

- **DatePicker:** Fix end date outside of days ([219540c](https://github.com/Royal-Navy/design-system/commit/219540ce2a3c8ee3de18821647d035927b6e7ec7))
- **Select:** Increase specificity of padding ([466e213](https://github.com/Royal-Navy/design-system/commit/466e2139f031a5f1e887713ae4bee1f58fc00f4a))
- **Select:** Use correct class selector ([ac30aff](https://github.com/Royal-Navy/design-system/commit/ac30aff98c49db0c1def9416fcba8835fa09f386))

# [2.43.0](https://github.com/Royal-Navy/design-system/compare/2.42.2...2.43.0) (2021-03-24)

### Bug Fixes

- **Timeline:** Correctly set width of days ([67ef974](https://github.com/Royal-Navy/design-system/commit/67ef9741de49b2ebfa76ff545e99a70d97049909))

### Features

- **Timeline:** Add `hideScaling` prop ([c042b7f](https://github.com/Royal-Navy/design-system/commit/c042b7f0a08669c28d59b966934aeb51b2d5229d))

## [2.42.2](https://github.com/Royal-Navy/design-system/compare/2.42.1...2.42.2) (2021-03-23)

### Bug Fixes

- **Timeline:** Update dates when navigating ([c16a429](https://github.com/Royal-Navy/design-system/commit/c16a429da1e98fb80feb04273a9c5fc352da8775))

## [2.42.1](https://github.com/Royal-Navy/design-system/compare/2.42.0...2.42.1) (2021-03-22)

**Note:** Version bump only for package royal-navy-design-system

# [2.42.0](https://github.com/Royal-Navy/design-system/compare/2.41.0...2.42.0) (2021-03-19)

### Features

- **Pagination:** Update to condensed version ([e57e671](https://github.com/Royal-Navy/design-system/commit/e57e67195206b05656a4f740e3598e7416763e4f))

# [2.41.0](https://github.com/Royal-Navy/design-system/compare/2.40.2...2.41.0) (2021-03-17)

### Features

- **Timeline:** Add ability to customise row CSS ([138c5b5](https://github.com/Royal-Navy/design-system/commit/138c5b52c6f46ca8916927a1253ee93833b8ed0e))

## [2.40.2](https://github.com/Royal-Navy/design-system/compare/2.40.1...2.40.2) (2021-03-16)

**Note:** Version bump only for package royal-navy-design-system

## [2.40.1](https://github.com/Royal-Navy/design-system/compare/2.40.0...2.40.1) (2021-03-12)

**Note:** Version bump only for package royal-navy-design-system

# [2.40.0](https://github.com/Royal-Navy/design-system/compare/2.39.0...2.40.0) (2021-03-11)

### Features

- **Timeline:** Add prop to hide toolbar ([c2932d9](https://github.com/Royal-Navy/design-system/commit/c2932d9ef5325ac2ea17da3f692ab1be4608dcd9))

# [2.39.0](https://github.com/Royal-Navy/design-system/compare/2.38.3...2.39.0) (2021-03-10)

### Bug Fixes

- **CSSFramework:** Add missing container classes ([10d25b3](https://github.com/Royal-Navy/design-system/commit/10d25b3c0092df7c4416025a995be3f05daba2d9))
- **FloatingBox:** Add missing export ([0b8f421](https://github.com/Royal-Navy/design-system/commit/0b8f4213d9efd46ef1a592f4b4793d325e91eb41))

### Features

- **Container:** Add missing layout component ([9583ad3](https://github.com/Royal-Navy/design-system/commit/9583ad3d5bc8560072ab3eb910ed387760018516))

## [2.38.3](https://github.com/Royal-Navy/design-system/compare/2.38.2...2.38.3) (2021-03-08)

### Bug Fixes

- **Timeline:** Show all days if `endDate` supplied ([45eaab3](https://github.com/Royal-Navy/design-system/commit/45eaab3091a21ba1b0ba4875d0757edd331d30d5))
- **Timeline:** Use `intervalSize` for `maxWidth` ([f35b3ab](https://github.com/Royal-Navy/design-system/commit/f35b3abfecb71037a02c668535735cc46f6284d5))

## [2.38.2](https://github.com/Royal-Navy/design-system/compare/2.38.1...2.38.2) (2021-03-04)

### Bug Fixes

- **Timeline:** Reduce day display threshold ([60d95e6](https://github.com/Royal-Navy/design-system/commit/60d95e673a05314a8c9ac6873e27cbab21ac6c02))
- **Timeline:** Use `range` at default zoom level ([c655d7d](https://github.com/Royal-Navy/design-system/commit/c655d7dafea1d444b49cbe569e2497da3d5f931f))

## [2.38.1](https://github.com/Royal-Navy/design-system/compare/2.38.0...2.38.1) (2021-03-02)

**Note:** Version bump only for package royal-navy-design-system

# [2.38.0](https://github.com/Royal-Navy/design-system/compare/2.37.0...2.38.0) (2021-03-01)

### Features

- **Timeline:** Add readability to 5 year view ([cf4a10b](https://github.com/Royal-Navy/design-system/commit/cf4a10b5812c430e78739a6e53a1bbce873f6671))
- **Timeline:** Add thick border for December ([496c924](https://github.com/Royal-Navy/design-system/commit/496c92486a64400adfe57f6f386ae40a6f27c7e9))

# [2.37.0](https://github.com/Royal-Navy/design-system/compare/2.36.3...2.37.0) (2021-02-26)

### Bug Fixes

- **DocsSite:** Prevent bleeding `TabSet` ([9277171](https://github.com/Royal-Navy/design-system/commit/92771714d1eef6df6f13e28ebc78425e916ca243))

### Features

- **Timeline:** Add scaling ([a25ba0a](https://github.com/Royal-Navy/design-system/commit/a25ba0ae4daa0fd325e1bddeb104b6b10f2779de))

## [2.36.3](https://github.com/Royal-Navy/design-system/compare/2.36.2...2.36.3) (2021-02-24)

### Bug Fixes

- **Timeline:** Pass params to custom render ([c1fbbf0](https://github.com/Royal-Navy/design-system/commit/c1fbbf02fc3354b7b594881d3d5d40b49552a08d))

## [2.36.2](https://github.com/Royal-Navy/design-system/compare/2.36.1...2.36.2) (2021-02-23)

### Bug Fixes

- **RangeSlider:** Drill missing `mode` prop ([345d132](https://github.com/Royal-Navy/design-system/commit/345d1326748bff87c8ef0faab3c2de7ae951e7e4))
- **RangeSlider:** Drill some additional base props ([e5a837c](https://github.com/Royal-Navy/design-system/commit/e5a837cdf031ba0c1e32ce73988fddd53b4a2ecb))

## [2.36.1](https://github.com/Royal-Navy/design-system/compare/2.36.0...2.36.1) (2021-02-19)

### Bug Fixes

- **Timeline:** Add bg colour to toolbar ([65f447b](https://github.com/Royal-Navy/design-system/commit/65f447b767a56f5aad83f5dc8fde3fdd7f6c3119))

# [2.36.0](https://github.com/Royal-Navy/design-system/compare/2.35.1...2.36.0) (2021-02-19)

### Features

- **Timeline:** Move navigation to toolbar ([385eeeb](https://github.com/Royal-Navy/design-system/commit/385eeebf232dd2d38bf2d875abcbc136e6040f13))

## [2.35.1](https://github.com/Royal-Navy/design-system/compare/2.35.0...2.35.1) (2021-02-18)

**Note:** Version bump only for package royal-navy-design-system

# [2.35.0](https://github.com/Royal-Navy/design-system/compare/2.34.1...2.35.0) (2021-02-15)

### Features

- **TabSet:** Add ability to show tabs full width ([8e17800](https://github.com/Royal-Navy/design-system/commit/8e17800a815431c6ecf8096e0f8356d9589f2958))
- **TabSet:** Scroll content that overflows ([b640624](https://github.com/Royal-Navy/design-system/commit/b640624223a7928327a91e8beeb18fd2bb331eef))

## [2.34.1](https://github.com/Royal-Navy/design-system/compare/2.34.0...2.34.1) (2021-02-12)

### Bug Fixes

- **TabNav:** Add export to expose TabNav component ([d0ca0a9](https://github.com/Royal-Navy/design-system/commit/d0ca0a90c712ed9305fdc13a7a75bfb64a8c11ee))

# [2.34.0](https://github.com/Royal-Navy/design-system/compare/2.33.1...2.34.0) (2021-02-10)

### Bug Fixes

- **IconLibrary:** Adjust DropdownIndicatorIcon styles ([1c4c1f2](https://github.com/Royal-Navy/design-system/commit/1c4c1f2769d7aa32bafd8b9792da625d950376dc))

### Features

- **IconLibrary:** Add additional icons ([f463805](https://github.com/Royal-Navy/design-system/commit/f463805430b6a560168b9d00dd3612a4f0bbcb0d))

## [2.33.1](https://github.com/Royal-Navy/design-system/compare/2.33.0...2.33.1) (2021-02-09)

**Note:** Version bump only for package royal-navy-design-system

# [2.33.0](https://github.com/Royal-Navy/design-system/compare/2.32.2...2.33.0) (2021-02-08)

### Bug Fixes

- **DocsSite:** Tweak hero CTA styling ([a68b666](https://github.com/Royal-Navy/design-system/commit/a68b66603c8387c1cfe62c70db1ae75b6a7e1db1))

### Features

- **Sketch Library:** Add 500 new Material Icons ([c0d85d3](https://github.com/Royal-Navy/design-system/commit/c0d85d3370e7386af9688475d5c9c5b1ccc7a8f5))

## [2.32.2](https://github.com/Royal-Navy/design-system/compare/2.32.1...2.32.2) (2021-02-05)

### Bug Fixes

- **CRATemplateRoyalNavy:** Add missing type ([b2fb0b1](https://github.com/Royal-Navy/design-system/commit/b2fb0b159f78c1f110d6d4283edf1addfbabe459))

## [2.32.1](https://github.com/Royal-Navy/design-system/compare/2.32.0...2.32.1) (2021-02-03)

### Bug Fixes

- **Sidebar:** Display legacy sidebar notification icon ([12b4d2c](https://github.com/Royal-Navy/design-system/commit/12b4d2cd031010007a346ab0491b305a80748d8d))

# [2.32.0](https://github.com/Royal-Navy/design-system/compare/2.31.1...2.32.0) (2021-02-02)

### Bug Fixes

- **CheckboxEnhanced:** Resolve unclickable label ([3247802](https://github.com/Royal-Navy/design-system/commit/3247802e7a4b64ad849b7cb64e6a5c978fef6911))

### Features

- **ReactComponentLibrary:** Spread arbitrary props ([e42ad6f](https://github.com/Royal-Navy/design-system/commit/e42ad6fb35ac6945f005937f8420eb3ce509f74f))

## [2.31.1](https://github.com/Royal-Navy/design-system/compare/2.31.0...2.31.1) (2021-02-01)

### Bug Fixes

- **Masthead:** Correctly apply spacers based on features ([7e3a5ee](https://github.com/Royal-Navy/design-system/commit/7e3a5ee3839a9159edb34c8f42012fc8a78e8a06))
- **Masthead:** Prevent `Avatar` link text-decoration ([961f85d](https://github.com/Royal-Navy/design-system/commit/961f85d7f1a931adf315ddb33800b5802a08f3f9))
- **SearchBar:** Resolve git case sensitivity issue ([7ef7ca2](https://github.com/Royal-Navy/design-system/commit/7ef7ca21c1228120ea6252bbbc1817707d57dab5))
- **Select:** Resolve visual regressions introduced by refactor ([a522322](https://github.com/Royal-Navy/design-system/commit/a52232266e7fefcb0ce6f1b458f9fab05cb05648))

# [2.31.0](https://github.com/Royal-Navy/design-system/compare/2.30.8...2.31.0) (2021-01-27)

### Features

- **ContextMenu:** Add position above/below ([df30343](https://github.com/Royal-Navy/design-system/commit/df303439935bd71b2adb1192a38527b7d958c382))

## [2.30.8](https://github.com/Royal-Navy/design-system/compare/2.30.7...2.30.8) (2021-01-26)

### Bug Fixes

- **Select:** Resolve positioning issue ([4644769](https://github.com/Royal-Navy/design-system/commit/464476964c0c040501b2508613d1b2777b3382d5))
- **SidebarE:** Resolve legacy Chrome squashed icon ([7f1cd04](https://github.com/Royal-Navy/design-system/commit/7f1cd04022cc1882809c32082995caae4f6ae7e0))

## [2.30.7](https://github.com/Royal-Navy/design-system/compare/2.30.6...2.30.7) (2021-01-25)

### Bug Fixes

- **Checkbox:** Add missing invalid state story ([5d8c683](https://github.com/Royal-Navy/design-system/commit/5d8c6836f5f435c3ee934d3b5fd38b5521c2cc57))
- **Radio:** Add missing invalid state story ([d885e1c](https://github.com/Royal-Navy/design-system/commit/d885e1c40207632ba14c88b27a9dd9810ece27a2))
- **RadioEnhanced:** Resolve glitchy hover state cursor ([1467db7](https://github.com/Royal-Navy/design-system/commit/1467db7249c5afe52390af9272542f0f05e34b25))

## [2.30.6](https://github.com/Royal-Navy/design-system/compare/2.30.5...2.30.6) (2021-01-20)

**Note:** Version bump only for package royal-navy-design-system

## [2.30.5](https://github.com/Royal-Navy/design-system/compare/2.30.4...2.30.5) (2021-01-19)

### Bug Fixes

- **ContextMenu:** Add scoped `z-index` ([d477a7a](https://github.com/Royal-Navy/design-system/commit/d477a7a80375ded32dc76f70951ea6d4524dfb65))
- **Drawer:** Resolve incorrect close button styling ([6179fa6](https://github.com/Royal-Navy/design-system/commit/6179fa615a2ac982973cc40c605b7e8794b09ff8))

## [2.30.4](https://github.com/Royal-Navy/design-system/compare/2.30.3...2.30.4) (2021-01-18)

### Bug Fixes

- **MediaQuery:** Remove font set ([81405ce](https://github.com/Royal-Navy/design-system/commit/81405ce804153e33acd3476f74d91f29425d7dee))
- **Timeline:** Remove deprecation warning ([5c3781d](https://github.com/Royal-Navy/design-system/commit/5c3781d940008b0c55fab30e220b3fef40517fb4))
- **Timeline:** Update deprecated references ([c815411](https://github.com/Royal-Navy/design-system/commit/c8154119ba79c32554d717d51959ff0b8c6113a3))

## [2.30.3](https://github.com/Royal-Navy/design-system/compare/2.30.2...2.30.3) (2021-01-13)

### Bug Fixes

- **Button:** Combine `large` and `xlarge` ([44a6f5c](https://github.com/Royal-Navy/design-system/commit/44a6f5c58c3a96b371542830c72eb704067ba8fc))
- **DesignTokens:** Resolve mediaQuery nested interpolations ([f3e7af5](https://github.com/Royal-Navy/design-system/commit/f3e7af5cab9b763dd48ee7831a28c2382c1267c9))

## [2.30.2](https://github.com/Royal-Navy/design-system/compare/2.30.1...2.30.2) (2021-01-11)

### Bug Fixes

- **DocsSite:** Add legacy `.rn-container` ([4c7986f](https://github.com/Royal-Navy/design-system/commit/4c7986fe4638167902fb8caf1f79f3ac84a56eb2))

## [2.30.1](https://github.com/Royal-Navy/design-system/compare/2.30.0...2.30.1) (2021-01-11)

**Note:** Version bump only for package royal-navy-design-system

# [2.30.0](https://github.com/Royal-Navy/design-system/compare/2.29.0...2.30.0) (2021-01-07)

### Features

- **CardFrame:** Use styled-components ([35c70af](https://github.com/Royal-Navy/design-system/commit/35c70af3831030c7810791e70bb27a83f139b018))

# [2.29.0](https://github.com/Royal-Navy/design-system/compare/2.28.0...2.29.0) (2021-01-06)

### Bug Fixes

- **ContextMenu:** Fix mouse event in context menu ([bb9eba4](https://github.com/Royal-Navy/design-system/commit/bb9eba4f3a561c3a6f11b1cff146ce5156869ca3))
- **IconLibrary:** Export missing interface ([9730adf](https://github.com/Royal-Navy/design-system/commit/9730adfa21b340deae258fac204d9962c53f6862))

### Features

- **Popover:** Add prop for altering close delay ([66c8741](https://github.com/Royal-Navy/design-system/commit/66c8741291bc68f6f9769a224cd15b68ca7e3461))

# [2.28.0](https://github.com/Royal-Navy/design-system/compare/2.27.0...2.28.0) (2021-01-05)

### Features

- **ContextMenu:** Add show and hide events ([0db4ebd](https://github.com/Royal-Navy/design-system/commit/0db4ebdb572565a740da0f63ba75a168c9cd3c0c))

# [2.27.0](https://github.com/Royal-Navy/design-system/compare/2.26.0...2.27.0) (2020-12-18)

### Features

- **DatePicker:** Add ability to customise format ([1c8f62f](https://github.com/Royal-Navy/design-system/commit/1c8f62f8932d6f924c78b47852858c8c3522a942)), closes [#35](https://github.com/Royal-Navy/design-system/issues/35)
- **DocsSite:** Allow HTML to be rendered ([76b5648](https://github.com/Royal-Navy/design-system/commit/76b5648d1bf5642bc84daf3271d38a2569b65396))

# [2.26.0](https://github.com/Royal-Navy/design-system/compare/2.25.0...2.26.0) (2020-12-16)

### Features

- **Badge:** Migrate to styled-components ([1eea54a](https://github.com/Royal-Navy/design-system/commit/1eea54ae41fb4b56e357d01910217bd7928963eb))
- **ContextMenu:** Allow open on a left click ([6f32dd3](https://github.com/Royal-Navy/design-system/commit/6f32dd3ba24c05e2f9f9d074a9a2a9073cd95a5e))
- **ContextMenu:** Prevent padding without icons ([2f680f5](https://github.com/Royal-Navy/design-system/commit/2f680f5c3991c586172ec212b4b2be5d60c2992e))

# [2.25.0](https://github.com/Royal-Navy/design-system/compare/2.24.0...2.25.0) (2020-12-15)

### Features

- **Drawer:** Add ability to drill `ref` ([ff21bfd](https://github.com/Royal-Navy/design-system/commit/ff21bfd9fda5b8ffbcc6286dc9294e117d2d4829))
- **ESLintConfigReact:** Add exceptions for new rules introduced from deps ([1a5699d](https://github.com/Royal-Navy/design-system/commit/1a5699d5374635f03febc8a8fcce34baae1a5ed3))
- **ESLintConfigReact:** Exclude false positive report of no-shadow lint rule ([60213c2](https://github.com/Royal-Navy/design-system/commit/60213c2fcd756653cbd52707b9a422bef7c86a83))
- **ESLintConfigReact:** Update Lint dependency to support Typescript 4 ([1416da9](https://github.com/Royal-Navy/design-system/commit/1416da98a66586330f5fedf31ff355d7e294f5c1))

# (2020-12-14)

### Features

- **Drawer:** Add ability to drill `ref` ([ff21bfd](https://github.com/Royal-Navy/design-system/commit/ff21bfd9fda5b8ffbcc6286dc9294e117d2d4829))

# [2.24.0](https://github.com/Royal-Navy/design-system/compare/2.23.2...2.24.0) (2020-12-14)

### Features

- **ReactComponentLibrary:** Add logging wrapper ([e53568a](https://github.com/Royal-Navy/design-system/commit/e53568a2e2672fc77f2e2c3ea8e37e191538718a))

## [2.23.2](https://github.com/Royal-Navy/design-system/compare/2.23.1...2.23.2) (2020-12-11)

## [2.23.1](https://github.com/Royal-Navy/design-system/compare/2.23.0...2.23.1) (2020-12-10)

# [2.23.0](https://github.com/Royal-Navy/design-system/compare/2.22.0...2.23.0) (2020-12-09)

### Bug Fixes

- **ReactComponentLibrary:** Resolve clashing dependency ([b162148](https://github.com/Royal-Navy/design-system/commit/b1621487256388d142552b4da93cbcf58f2261d5))
- **Select:** Add missing type arg post dep upgrade ([a0b3326](https://github.com/Royal-Navy/design-system/commit/a0b33269b195e617680de31737f584afe0f70e9c))

### Features

- **DesignTokens:** Expose tagged literal `bp` breakpoint selector ([6a7f6b7](https://github.com/Royal-Navy/design-system/commit/6a7f6b70c7c38a7cef4d8e6b3d809af357843927))

# [2.22.0](https://github.com/Royal-Navy/design-system/compare/2.21.1...2.22.0) (2020-12-04)

### Features

- **Pagination:** Migrate to styled-components ([8f9d94d](https://github.com/Royal-Navy/design-system/commit/8f9d94d9f68649cb555946a91934869d984caff8))

## [2.21.1](https://github.com/Royal-Navy/design-system/compare/2.21.0...2.21.1) (2020-12-03)

# [2.21.0](https://github.com/Royal-Navy/design-system/compare/2.20.2...2.21.0) (2020-12-02)

### Bug Fixes

- **DocsSite:** Add `gatsby-plugin-styled-components` ([4ed3b0d](https://github.com/Royal-Navy/design-system/commit/4ed3b0d6f96f4aebffeaaf08775833811860e50c))
- **DocsSite:** Update outdated Compound Timeline example ([121dce6](https://github.com/Royal-Navy/design-system/commit/121dce62498dbe1e021b6c554b01e23182dc59fd))

### Features

- **Docs:** Update footer logo ([6774758](https://github.com/Royal-Navy/design-system/commit/677475890e1fe20744e93acda0eff99df39b01be))
- **Storybook:** Add `Story` source tab add on ([31d1952](https://github.com/Royal-Navy/design-system/commit/31d1952e289f532a6e1babe208841e4e1d3a7423))

## [2.20.2](https://github.com/Royal-Navy/design-system/compare/2.20.1...2.20.2) (2020-12-01)

### Bug Fixes

- **FloatingBox:** Resolve sizing issue ([8f54119](https://github.com/Royal-Navy/design-system/commit/8f541193a6d18d510ceeffaf581668aba30946fd))

## [2.20.1](https://github.com/Royal-Navy/design-system/compare/2.20.0...2.20.1) (2020-11-30)

### Bug Fixes

- **SidebarE:** Add userLink and exitLink props ([b11ae61](https://github.com/Royal-Navy/design-system/commit/b11ae61483e6d7682123c8d2fac63da4881d67b1))

# [2.20.0](https://github.com/Royal-Navy/design-system/compare/2.19.0...2.20.0) (2020-11-25)

### Bug Fixes

- **Changelog:** Remove bad entries ([0d6a9d5](https://github.com/Royal-Navy/design-system/commit/0d6a9d53bbeae8972d88f06c1f2baefbb821fd73))
- **Timeline:** Change z-indexes to fix stacking of Timeline elements ([36c5200](https://github.com/Royal-Navy/design-system/commit/36c52003fabe436a7e85949141087ef89c42440b))
- **Version:** Reset version numbers ([eaae748](https://github.com/Royal-Navy/design-system/commit/eaae748d81fe46adb19ccb1de3008860c376d962))

### Features

- **Pagination:** Expose `initialPage` prop ([7d3c622](https://github.com/Royal-Navy/design-system/commit/7d3c62244d53f6497f0e1764050cdd1063ca562b))
- **Select:** Convert to styled-components ([bec59a1](https://github.com/Royal-Navy/design-system/commit/bec59a1ab83567b871c396bc787ca8f46a437f1a))

# [2.19.0](https://github.com/Royal-Navy/design-system/compare/2.18.0...2.19.0) (2020-11-18)

### Bug Fixes

- **Checkbox:** Update broken Formik stories ([4ae5bee](https://github.com/Royal-Navy/design-system/commit/4ae5beee9eb8f5a15cc910683ef251323e1d3a85))
- **ContextMenu:** Resolve React console warnings ([84614e7](https://github.com/Royal-Navy/design-system/commit/84614e72cf725593a5addc756e76575423e3d017))
- **Nav:** Fix arbitrary prop drilling ([0d074a9](https://github.com/Royal-Navy/design-system/commit/0d074a905e7e7b25ac5e8bc89dfed8f4d686f1fe))
- **NumberInput:** Use solid border ([97fe357](https://github.com/Royal-Navy/design-system/commit/97fe3579fbfefdff244d37fb467e372500fcc1a6))
- **RangeSlider:** Fix styled-components warning for icons ([c8b2725](https://github.com/Royal-Navy/design-system/commit/c8b2725d6a3560e764b980b23f450a2b6e2259ff))
- **RangeSlider:** Use `attrs` to prevent excessive class generation ([45db7f7](https://github.com/Royal-Navy/design-system/commit/45db7f78798f0ab21a64d3616d71bd8bd154df70))
- **ReactComponentLibrary:** Do not drill `isInvalid` prop to DOM nodes ([7b2d067](https://github.com/Royal-Navy/design-system/commit/7b2d0676609683ca9247560f44c9a0fa45662290))
- **Timeline:** Add hidden cell when no cells ([c609427](https://github.com/Royal-Navy/design-system/commit/c6094275c2d16c490e35c2fdb4d582fd8fc9142b))
- **Timeline:** Correct row column background mismatch ([63db7c1](https://github.com/Royal-Navy/design-system/commit/63db7c1334d37ffa3c0b09f3e0e972fb093aae65))

### Features

- **Checkbox:** Explicitly expose `checked` and `defaultChecked` ([4a898bf](https://github.com/Royal-Navy/design-system/commit/4a898bf8453e12648e8cf02701d55e3dc696e048))
- **Select:** Add ability to display `icon` ([0fa9531](https://github.com/Royal-Navy/design-system/commit/0fa9531cd842cfe25cb680e044edb1db316aea3c))

# [2.18.0](https://github.com/Royal-Navy/design-system/compare/2.17.0...2.18.0) (2020-11-12)

### Bug Fixes

- **Dropdown:** Fix label in ie 11 ([341a456](https://github.com/Royal-Navy/design-system/commit/341a4564170f9665d1a9e07b328385bf21ada8a6))
- **Popover:** Prevent hidden Popover blocking covered content ([4634f1c](https://github.com/Royal-Navy/design-system/commit/4634f1c5d0e25213f3fdc0d16f7da443d8baf332))
- **ReactComponentLibrary:** Correctly extend some interfaces ([14e3fd7](https://github.com/Royal-Navy/design-system/commit/14e3fd764fe9964d2b71261ea3e8b5efac600e1d))
- **TextArea:** Fix bad merge ([dd957b8](https://github.com/Royal-Navy/design-system/commit/dd957b8935cab64c58cb5a99d2d7f75decc462ff))
- **TextInput:** Do not drill `isInvalid` prop to DOM node ([de8f4a9](https://github.com/Royal-Navy/design-system/commit/de8f4a93befb9d970ca456441a7b5c84e4d3e6b4))

### Features

- **TextArea:** Convert to `styled-components` ([8d190a5](https://github.com/Royal-Navy/design-system/commit/8d190a5c8fe5e4e70b949a089536a7887c0dbcbe))

# [2.17.0](https://github.com/Royal-Navy/design-system/compare/2.16.0...2.17.0) (2020-11-05)

### Bug Fixes

- **CRATemplateRoyalNavy:** Add `jest-canvas-mock` ([227a3f3](https://github.com/Royal-Navy/design-system/commit/227a3f36858299062193d45034d93795ffc09873))
- **CRATemplateRoyalNavy:** Remove service worker script ([61caa14](https://github.com/Royal-Navy/design-system/commit/61caa141ddd48e6c4bfa7a37af0347349083dec0))
- **Dropdown:** Fix broken icons story ([1611d1e](https://github.com/Royal-Navy/design-system/commit/1611d1e2ab0ab9c2b7acae1ed8e2bd58b1463fdc))
- **Dropdown:** Update end adornment styles ([23092ea](https://github.com/Royal-Navy/design-system/commit/23092eada8c63da83d9e4612b84f9bc805cd61fc))
- **Dropdown:** Use transient prop ([d7a4795](https://github.com/Royal-Navy/design-system/commit/d7a479539b451be59b785a3da0645d77cde2cd4c))
- **NumberInput:** Remove references to classes ([2a4778e](https://github.com/Royal-Navy/design-system/commit/2a4778e246e6379da7a39ab7a7bf9c2a2b263990))
- **NumberInput:** Round down offset calculation ([2509bfd](https://github.com/Royal-Navy/design-system/commit/2509bfde1cfe4a0cbc8d523e9bae7c28049655de))
- **NumberInput:** Round up to nearest three ([eee613a](https://github.com/Royal-Navy/design-system/commit/eee613a3922eba440efe8e67df1d714e86ab6956))
- **NumberInput:** Show unit/value after calculation ([bb4fdea](https://github.com/Royal-Navy/design-system/commit/bb4fdea53a194c120d0b329fceb55ac287833214))
- **NumberInput:** Shrink label with unit ([31b4301](https://github.com/Royal-Navy/design-system/commit/31b43018ab5c695fbbb2843ffe9a606f6102d319))
- **RangeSlider:** Fix rail positioning ([2a89fac](https://github.com/Royal-Navy/design-system/commit/2a89fac03b9f61c8b3944c1d644df53978dce681))
- **RangeSlider:** Only invoke `onUpdate` if provided ([4e154d8](https://github.com/Royal-Navy/design-system/commit/4e154d8548896f55e759d12d2eb59e2e2217eebd))
- **Sheet:** Adjust positioning caclculation ([89ba43a](https://github.com/Royal-Navy/design-system/commit/89ba43a5e31f8a38afa545dd845bc56b3ccb1d28))
- **SidebarE:** Adjust icon size ([e0e1ce3](https://github.com/Royal-Navy/design-system/commit/e0e1ce34873721a33e41f85b3d396c0287174a39))
- **SidebarE:** Rename and export ([291c7e2](https://github.com/Royal-Navy/design-system/commit/291c7e23e5bff033013267855834c05697a8762e))
- **Timeline:** Render events beyond range ([cfcc847](https://github.com/Royal-Navy/design-system/commit/cfcc847b3dbf0324d6be535f6af4f171ffb7077a))
- **Tooltip:** Allow for optional description ([ef6f3be](https://github.com/Royal-Navy/design-system/commit/ef6f3bea5fb8305f76af98e96d8f80d0af9b3d16))
- **Tooltip:** Set `children` as optional ([6b30c74](https://github.com/Royal-Navy/design-system/commit/6b30c74eb948f6601b91ac9111b68d030faa8495))

### Features

- **ContextMenu:** Match design to Sketch component ([86ba9ff](https://github.com/Royal-Navy/design-system/commit/86ba9ffc50d435fce93689e3de4cd4fa6dd64b9b))
- **Dropdown:** Add label icon ([98f9818](https://github.com/Royal-Navy/design-system/commit/98f98182669a53578da7ab3ba17365ab334ff08a))
- **Dropdown:** Migrate to styled-components ([65193fa](https://github.com/Royal-Navy/design-system/commit/65193fad82d7a26ee97e63c030e569a29254a84f))
- **FloatingBox:** Add Storybook examples ([7b14231](https://github.com/Royal-Navy/design-system/commit/7b142319cf8eb1ccccc4666d670f092a67156b65))
- **FloatingBox:** Use `styled-components` ([80180db](https://github.com/Royal-Navy/design-system/commit/80180db9d837104de56db4ec54e5c36c83431c0d))
- **NumberInput:** Add clear button ([687000d](https://github.com/Royal-Navy/design-system/commit/687000de422c1944d8b9d4fe658225ff5ed4596d))
- **NumberInput:** Migrate to Styled Components ([985fba3](https://github.com/Royal-Navy/design-system/commit/985fba36e35c2e7cdf4762f3a5b7e3e7fb352933))
- **NumberInput:** Use SC for form validation ([90d0bea](https://github.com/Royal-Navy/design-system/commit/90d0bea4a25986c50430be5b2da91604e22cf3e7))
- **Popover:** Control with click instead of hover ([032eb2b](https://github.com/Royal-Navy/design-system/commit/032eb2b7005745e88d2221a1f77d3b529a8bdaba))
- **Popover:** Hide `Popover` with document click ([c280d14](https://github.com/Royal-Navy/design-system/commit/c280d14e866c68a9938d256e39286863dd64d650))
- **Popover:** Use `styled-components` ([06e725f](https://github.com/Royal-Navy/design-system/commit/06e725fd9ac88fdce9b18bdca890bb26187f9eff))
- **RangeSlider:** Add support for custom value formatter ([536686c](https://github.com/Royal-Navy/design-system/commit/536686c93e37f083715c44b80180c90faffbf8f4)), closes [#1561](https://github.com/Royal-Navy/design-system/issues/1561)
- **Select:** Document `isDisabled` prop ([c877d7b](https://github.com/Royal-Navy/design-system/commit/c877d7bc27c338c2ef36221b14a5fdd1640ee9e7))
- **Sheet:** Add ability to specify timings ([48e0ccb](https://github.com/Royal-Navy/design-system/commit/48e0ccb48aa8d0082bc2c879f6595f2184945bc1))
- **Sheet:** Update styling to match new designs ([089ec29](https://github.com/Royal-Navy/design-system/commit/089ec29889a15b143c54bbf4361558d182aeb1d1))
- **SidebarE:** Add `SidebarWrapper` layout helper ([3fe67f2](https://github.com/Royal-Navy/design-system/commit/3fe67f22369aaa366acd7b048df910b0bca2ee4d))
- **SidebarE:** Add ability to render sub-nav ([3c1715e](https://github.com/Royal-Navy/design-system/commit/3c1715e67b103c3e95b3b69b8e64a87881749a70))
- **SidebarE:** Add collapsed user menu ([2d12b42](https://github.com/Royal-Navy/design-system/commit/2d12b4217269a2c7d562209f350f3b6b4544c875))
- **SidebarE:** Add notification panel ([077da25](https://github.com/Royal-Navy/design-system/commit/077da251dfda69ea0b0f9c4b68859dd04e1e5b93))
- **SidebarE:** Add transition animations ([976950c](https://github.com/Royal-Navy/design-system/commit/976950c760803752f553775e19404e606d1ed4fa))
- **SidebarE:** Display Tooltip on collapsed hover ([d39db66](https://github.com/Royal-Navy/design-system/commit/d39db66754d7e509fb593e8d07827f85beaa8f67))
- **SidebarE:** Implement baseline experimental Sidebar ([8855c02](https://github.com/Royal-Navy/design-system/commit/8855c02f3889d3c1065d437800a0db6c31cfcd72))
- **SidebarE:** Make header optional ([af03090](https://github.com/Royal-Navy/design-system/commit/af03090d401af9c2ca4ce5e9533e73bc3585fae0))
- **SidebarE:** Only display handle on mouseOver ([a66b08f](https://github.com/Royal-Navy/design-system/commit/a66b08f29a703c34022ff510506340d3639a3948))
- **Tooltip:** Update styling to match new designs ([53e0ddf](https://github.com/Royal-Navy/design-system/commit/53e0ddf87581c5665efa4d77c2917c7b8851ab59))

# [2.16.0](https://github.com/Royal-Navy/design-system/compare/2.15.0...2.16.0) (2020-10-13)

### Bug Fixes

- **DatePicker:** Fix range selection ([09a2dad](https://github.com/Royal-Navy/design-system/commit/09a2dada0ad2ea90325dd2c8cd503bafec1080ae))
- **Formik:** Display nested field errors correctly ([281c05a](https://github.com/Royal-Navy/design-system/commit/281c05a3b839f44ca64f89dbbf4a7567ab190477))
- **NumberInput:** Separate `unit` from `input` ([ae4f632](https://github.com/Royal-Navy/design-system/commit/ae4f632761544f20933178053003cbc8cf1be416))
- **Select:** Add missing input props to test ([c9ddf31](https://github.com/Royal-Navy/design-system/commit/c9ddf31e120328f6864ff3be312f3e4b319b4a48))
- **TextArea:** Adjust label dependent on state ([2b2b904](https://github.com/Royal-Navy/design-system/commit/2b2b9043f8fc779357992a945310fc4d280cfaff))
- **TextInput:** Integrate `useInputValue` hook ([4d3bacc](https://github.com/Royal-Navy/design-system/commit/4d3bacc25f1cbcb66bb973f7c9c7f1be3da0d172))
- **Timeline:** Adjust broken `With custom hours` story ([e8432c9](https://github.com/Royal-Navy/design-system/commit/e8432c9fb8b133279adee79c5642472dbad38790))
- **Timeline:** Adjust offset calculation ([c5ba6d6](https://github.com/Royal-Navy/design-system/commit/c5ba6d6468c911e6271e436f0426589f1c23be48))
- **Timeline:** Allow arbitrary event `children` ([1e47649](https://github.com/Royal-Navy/design-system/commit/1e47649413643f123ec8604b616e9feedf538e16))
- **Timeline:** Forward className prop ([ea752b2](https://github.com/Royal-Navy/design-system/commit/ea752b25411343475fcff00b3427ee7d764b5769))
- **Timeline:** Preserve BEM classes for skeleton markup ([273f1ca](https://github.com/Royal-Navy/design-system/commit/273f1ca782a0cb75624cd438e79fcc9ed5950ae3))
- **Timeline:** Remove broken box-shadow ([b47b0ae](https://github.com/Royal-Navy/design-system/commit/b47b0ae83d5d338f5bae5d2b4b83166aa7d79ee3))
- **Timeline:** Remove rogue background colour ([425ca03](https://github.com/Royal-Navy/design-system/commit/425ca03fbb8b185964c366da9ca01a3f618526a5))
- **Timeline:** Set correct z-index for TodayMarker ([af34584](https://github.com/Royal-Navy/design-system/commit/af345845488aa4827543aff51112ddc9f7f9dd1b))

### Features

- **ContextMenu:** Add right-click behaviour ([a12c23c](https://github.com/Royal-Navy/design-system/commit/a12c23cc3c7039de809c5f560a431bddb85f3087))
- **ContextMenu:** Create base component ([c8a32e0](https://github.com/Royal-Navy/design-system/commit/c8a32e0526cbe3180b78e997f3a02e48d9d68d03))
- **DesignTokens:** Supplement with getters ([645980a](https://github.com/Royal-Navy/design-system/commit/645980a1b600fda0b0c5a74096130bdb218f4fd1))
- **IconLibrary:** Add chain and chain-break icons ([35c0714](https://github.com/Royal-Navy/design-system/commit/35c07149406d58041cc560757ca081409e4a306a)), closes [#1319](https://github.com/Royal-Navy/design-system/issues/1319) [#1188](https://github.com/Royal-Navy/design-system/issues/1188)
- **Timeline:** Add ability to change bar colour ([a94a366](https://github.com/Royal-Navy/design-system/commit/a94a366dcfaa47aef3dafa54a1a3a4838fd9cbaa))
- **Timeline:** Migrate to styled-components ([bc8acbc](https://github.com/Royal-Navy/design-system/commit/bc8acbc235938f2c93108fb9158e0e7a63b32a32))
- **Timeline:** Remove unwanted sidebar labels ([593dd0c](https://github.com/Royal-Navy/design-system/commit/593dd0cfd4fe09a15808faadc055d085aa772799))

# [2.15.0](https://github.com/Royal-Navy/design-system/compare/2.14.0...2.15.0) (2020-09-23)

### Bug Fixes

- **DatePicker:** Ensure `en-GB` is used for format ([dfc7a23](https://github.com/Royal-Navy/design-system/commit/dfc7a2328513a859fca527b8efab1ece1fbb2f43))
- **Docs:** Update Netlify team name ([674a0dc](https://github.com/Royal-Navy/design-system/commit/674a0dc26da9853177654ffedb01baf32c2fc11f))
- **IconLibrary:** Ensure dependency is installed downstream ([e940736](https://github.com/Royal-Navy/design-system/commit/e9407366c0944910b1e7c1e13a3c04776a8d8066))
- **RangeSlider:** Set correct handle `tabIndex` ([bd692fd](https://github.com/Royal-Navy/design-system/commit/bd692fda8c0e971e11553df591eda0ff8beea103))

### Features

- **Timeline:** Add ability to display hour blocks ([7df339c](https://github.com/Royal-Navy/design-system/commit/7df339c8b658b0e3eaa1d09952a6b6f621f56cc1))
- **Timeline:** Add ability to specify block size ([c69504a](https://github.com/Royal-Navy/design-system/commit/c69504a0762ff4577fb1dab1a0af05a1c08474f6))
- **Timeline:** Add custom render to hours ([2159107](https://github.com/Royal-Navy/design-system/commit/2159107affd219685e8016b76bf08caf6a45de86))
- **Timeline:** Constrain hours `blockSize` prop ([f9efecd](https://github.com/Royal-Navy/design-system/commit/f9efecdfd51dfdd7551508eaebabc1a771131202))
- **Timeline:** Display event using time offset ([0ae6d3b](https://github.com/Royal-Navy/design-system/commit/0ae6d3bfeed3cab1f97646633e856570a1223c0a))

# [2.14.0](https://github.com/Royal-Navy/design-system/compare/2.13.0...2.14.0) (2020-09-21)

### Bug Fixes

- **a11y:** Update error colours ([e28f031](https://github.com/Royal-Navy/design-system/commit/e28f03141aa0a143a67f8c06ff239612f9ed9ba6))
- **Alert:** Fix attribute set when not available ([005c359](https://github.com/Royal-Navy/design-system/commit/005c35903656ad5e25361c6ed109217dc0eecce6))
- **Breadcrumb:** Use flex for vertical center ([273c96c](https://github.com/Royal-Navy/design-system/commit/273c96cf626b8d1edf28df62d1bfbafc875088f2))
- **Breadcrumbs:** Output unique ID for SVG ([2fcaf6b](https://github.com/Royal-Navy/design-system/commit/2fcaf6b4868e661be42771b3fbcac12d0c47a19c))
- **Checkbox:** Add styling for disabled state ([97533aa](https://github.com/Royal-Navy/design-system/commit/97533aa3d488a0d2c0db505b729f900d8db8848a))
- **CI:** Build & deploy next ([9afe369](https://github.com/Royal-Navy/design-system/commit/9afe36962876f2b1a9a6d03c613a49957518ab7e))
- **CI:** Run test scripts ([5f6ffc4](https://github.com/Royal-Navy/design-system/commit/5f6ffc48ee6ca7adc54677b43bb606d0627d2974))
- **DataList:** Fix rules for a11y checks ([174f5e9](https://github.com/Royal-Navy/design-system/commit/174f5e91e3b96c18efe1d5f59b903544647a8dfe))
- **DatePicker:** Associate button with day picker ([73f9e66](https://github.com/Royal-Navy/design-system/commit/73f9e6620cb091a8cc2fc7bceb1606f8b44f85a8))
- **DatePicker:** Fix lag in values passed to onChange ([1030394](https://github.com/Royal-Navy/design-system/commit/1030394afbcf58acc9d9c26ca54b9d0df98c2092))
- **DatePicker:** Prevent warning with empty initial value ([a054472](https://github.com/Royal-Navy/design-system/commit/a05447200f8d7a2dc311c90f9aadb1695d7b2a07))
- **Dropdown:** Add `aria-label` attribute ([cf32557](https://github.com/Royal-Navy/design-system/commit/cf32557e5d4a8618c40c88f2a4906683946e5739))
- **Modal:** Add `aria-labelledby` conditionally ([35577df](https://github.com/Royal-Navy/design-system/commit/35577dfb60d798e02125c6e3ffcfba68493a330b))
- **Nav:** Remove broken story ([cb894a7](https://github.com/Royal-Navy/design-system/commit/cb894a7bf8dd74c1395284fc2b49007004420954))
- **NumberInput:** Set `aria-labelledby` attribute ([0100a20](https://github.com/Royal-Navy/design-system/commit/0100a20ace393fd311a1bcd0ea9244f8d0b10cf2))
- **NumberInput:** Set default `aria-label` ([ed45eb6](https://github.com/Royal-Navy/design-system/commit/ed45eb6dbcd9247526476d19b14e80aa69c3a700))
- **NumberInput:** Set value to 0 as default ([f37ba92](https://github.com/Royal-Navy/design-system/commit/f37ba92ffd3106dee3e82595eaf53f33f8150615))
- **Radio:** Add styling for disabled state ([04465d3](https://github.com/Royal-Navy/design-system/commit/04465d3d6371476ece37819ec6ee0a9d9a126081))
- **RangeSlider:** Add missing tabIndex to Handle ([d01d4cc](https://github.com/Royal-Navy/design-system/commit/d01d4cc446795fe4a70bde4620c07c5c9025263b))
- **RangeSlider:** Make ticks display without threshold ([20dcec8](https://github.com/Royal-Navy/design-system/commit/20dcec8cccb53e0d9ed59d9bd99d64580163d575))
- **RangeSlider:** Render ticks active if values above ([375eb60](https://github.com/Royal-Navy/design-system/commit/375eb60d890a3bb35f3e4437987340448f7e10eb))
- **Slider:** Fix a11y violations ([c25693f](https://github.com/Royal-Navy/design-system/commit/c25693fc217ea3ea1e5c7608adbf6ca1cb304264))
- **TabSet:** Set attributes correctly for a11y ([8fcb6c7](https://github.com/Royal-Navy/design-system/commit/8fcb6c78717d4db54186189b2b261534ed817ef0))
- **TextArea:** Remove rogue z-index ([fe826f8](https://github.com/Royal-Navy/design-system/commit/fe826f84b3b24a092f2b283eeef8ac9060bb2f18))
- **TextInput:** Remove unlikely scenario ([d9b7ad7](https://github.com/Royal-Navy/design-system/commit/d9b7ad7584750b8b1ac7499ac824f71be483ee91))
- **Timeline:** Adjust z-index ([db053be](https://github.com/Royal-Navy/design-system/commit/db053be3d32b04d6faf39a3895f930a8041b2e74))
- **Timeline:** Disable keyboard rules for story ([8f15ac0](https://github.com/Royal-Navy/design-system/commit/8f15ac00945c18d9c68d5be2923702342e013c31))
- **Timeline:** Display name for HOC rows ([e065603](https://github.com/Royal-Navy/design-system/commit/e065603f3f8427ae2918141a3c6cf32f60235522))
- **Timeline:** Fix duplicated elements in some environments ([bd66eda](https://github.com/Royal-Navy/design-system/commit/bd66edac0c1317633d4ab28b69bdbf2949e20cad))
- **Timeline:** Re-add custom months and weeks stories ([0cfada8](https://github.com/Royal-Navy/design-system/commit/0cfada8331a97b0cb82a4f5b4c6852ebd6c947e8))
- **TSConfig:** Convert .d.ts to .ts ([8ea8fa9](https://github.com/Royal-Navy/design-system/commit/8ea8fa9035783f91665b0e9987f7523b3f75ef8a))

### Features

- **Accessibility:** Add a11y tests ([d99f1ac](https://github.com/Royal-Navy/design-system/commit/d99f1ac9a6b6752c5ef783bf3088bd13ae937eaa))
- **Accessibility:** Add link to statement ([bfea9cc](https://github.com/Royal-Navy/design-system/commit/bfea9cc0d647707be624ecc96f1aff47460edcb6))
- **Accessibility:** Update statement ([ff02511](https://github.com/Royal-Navy/design-system/commit/ff02511390d2b2ad4395647a7bd26b36d6dce954))
- **DatePicker:** Add ability to disable days ([f6316c3](https://github.com/Royal-Navy/design-system/commit/f6316c366d756b5af58cffa350ea37300cb268a4))
- **DatePicker:** Allow `initialMonth` to be set without `startDate` ([6a61ef8](https://github.com/Royal-Navy/design-system/commit/6a61ef8ef8ad50b808e649c6e3f37403ede4d305))
- **DesignTokens:** Create base package ([36d0594](https://github.com/Royal-Navy/design-system/commit/36d059415af44816af9662521e1698c9fcb5edd9))
- **DesignTokens:** Link tokens to existing contexts ([d2c0270](https://github.com/Royal-Navy/design-system/commit/d2c0270ca7da6d3bdd3e4802a53d17e0691fc3d4))
- **Masthead:** Make avatar accessible ([130cf24](https://github.com/Royal-Navy/design-system/commit/130cf24efd653917fead4f62d61f16d25c52df6e))
- **RangeSlider:** Add ability to apply custom unit ([67faf6c](https://github.com/Royal-Navy/design-system/commit/67faf6ca7455c182178a3dcd4f967dbda96d325d))
- **RangeSlider:** Add percentage badge ([1148c77](https://github.com/Royal-Navy/design-system/commit/1148c77e6d6d17a71b4d776e458364f9df9a216a))
- **RangeSlider:** Colour code handles with thresholds ([448f476](https://github.com/Royal-Navy/design-system/commit/448f4769876f709ef32ad4e01c16f31a26cf53b5))
- **RangeSlider:** Colour code ticks with thresholds ([650eac1](https://github.com/Royal-Navy/design-system/commit/650eac149aaa05e105ae95c8d8459aeaee1fba40))
- **RangeSlider:** Enable tick display without stepped ([d40addc](https://github.com/Royal-Navy/design-system/commit/d40addcd1458f75e800b48fcb576a61b57de3001))
- **Storybook:** Upgrade to v6 ([120b2bd](https://github.com/Royal-Navy/design-system/commit/120b2bdd5854cbb83df62abbc60462793855b428))
- **TextArea:** Adjust label positioning ([b660aa0](https://github.com/Royal-Navy/design-system/commit/b660aa001407a35580989eb45a50eca5ccec8e5d))
- **Timeline:** Add `aria-label` to buttons ([eeb4c9f](https://github.com/Royal-Navy/design-system/commit/eeb4c9feecb5712c1e7c84db205ace14a55c6f70))
- **Timeline:** Add roles for no data ([fb0f2f5](https://github.com/Royal-Navy/design-system/commit/fb0f2f517aca15fc839be759cb8feb27b0d64731))
- **Timeline:** Disable keyboard checks for now ([8bcbc67](https://github.com/Royal-Navy/design-system/commit/8bcbc67cb1f77f7ed05704cd31b97edf288b22fa))

# [2.13.0](https://github.com/Royal-Navy/design-system/compare/2.12.0...2.13.0) (2020-08-26)

### Bug Fixes

- **ComponentLibrary:** Remove accidentally committed dist archive ([839821a](https://github.com/Royal-Navy/design-system/commit/839821a41b8b083acb386ba686f0d189df810ff1))
- **DatePicker:** Correct type of onChange prop ([4e9bada](https://github.com/Royal-Navy/design-system/commit/4e9badafc4953d99050f74b31f5577b0c8efff56))
- **DatePicker:** Repsect disabled prop ([167d85d](https://github.com/Royal-Navy/design-system/commit/167d85de9d1cf48e06d105f8257b1b6a3d4145c0))
- **Dropdown:** Resolve arrow visual glitch ([577d8f8](https://github.com/Royal-Navy/design-system/commit/577d8f887292c04dc894746c66b53d394d5f8ffb))
- **NumberInput:** Fix value update bug ([058aa3e](https://github.com/Royal-Navy/design-system/commit/058aa3e775dc28f69e87144e8558dac2b87b1b29))
- **Security:** Resolve dependencies ([4774f3f](https://github.com/Royal-Navy/design-system/commit/4774f3f94c25a7e406af41c82474e0902b6d2a9e))
- **TextInput:** Use icon library icons ([602e906](https://github.com/Royal-Navy/design-system/commit/602e90658e6a1d6069d7863c39e0da80a812eab6))

### Features

- **List:** Add aria roles ([c003d21](https://github.com/Royal-Navy/design-system/commit/c003d210fed20178c704d523ed5c4e72c29ebd61))
- **List:** Set `aria-labelledby` for list items ([d9a70a2](https://github.com/Royal-Navy/design-system/commit/d9a70a2cb8b61542c887c7f56100a7ef3f91c99a))
- **Modal:** Respect primaryButton.icon if set ([763c3a7](https://github.com/Royal-Navy/design-system/commit/763c3a7c1968b08f9ef845bdd00d4acd58def7a2))
- **NumberInput:** Add `aria-label` to buttons ([c56ee10](https://github.com/Royal-Navy/design-system/commit/c56ee10526b6eb8321d2af089e85bda99d38f3be))
- **NumberInput:** Apply `aria-label` to root element ([569a396](https://github.com/Royal-Navy/design-system/commit/569a396e76cbd669b2e5ffeadbc4a4d24ead01f6))
- **Table:** Add ability to display caption ([a456635](https://github.com/Royal-Navy/design-system/commit/a4566356519f56916a7e5928baab37c5d8fed55b))
- **Table:** Apply `aria-hidden` to sort icons ([fca9fdf](https://github.com/Royal-Navy/design-system/commit/fca9fdf48de45f97c1c0cbe2d110f4283d6f20ae))
- **TabSet:** Define `aria-label` for tab ([c78dfce](https://github.com/Royal-Navy/design-system/commit/c78dfcee4cedacf363408418af4602f2b75fe92b))
- **TabSet:** Implement Keyboard control ([0fb44e4](https://github.com/Royal-Navy/design-system/commit/0fb44e4895845616030eca05d2fbd174cb27f4db))
- **Timeline:** Add `rowheader` roles ([dbe9a61](https://github.com/Royal-Navy/design-system/commit/dbe9a61fe540c08d85c4a044d1247d0792a28e16))

### Reverts

- Revert "fix(Timeline): Remove end date extension" ([a82e1c0](https://github.com/Royal-Navy/design-system/commit/a82e1c020fff4f6db3c32d8b200273f3a2edb32f))

# [2.12.0](https://github.com/Royal-Navy/design-system/compare/2.11.0...2.12.0) (2020-07-29)

### Bug Fixes

- **DatePicker:** Add explicit button type ([ab56979](https://github.com/Royal-Navy/design-system/commit/ab5697992b8b99ddd8ebe3eaa22f6468c8d8222e))
- **DatePicker:** Adjust grid flex styles ([7e051cc](https://github.com/Royal-Navy/design-system/commit/7e051ccae7869746d0df521bec8db68d34645171))
- **DatePicker:** Prevent month titles from wrapping ([e9f78df](https://github.com/Royal-Navy/design-system/commit/e9f78df8e2fb864519e1ea0173a404c4ee386bff))
- **NumberInput:** Call `onChange` callback ([df0419e](https://github.com/Royal-Navy/design-system/commit/df0419e44ea8fdef723e3f7ebe294fbeca008981))
- **Panel:** Add missing export ([78898d3](https://github.com/Royal-Navy/design-system/commit/78898d3a5576536c7c1e2104ab13124fe790a697))

### Features

- **Docs Site:** Update masthead logo to Design System ([c699203](https://github.com/Royal-Navy/design-system/commit/c699203270950145f35fcc9ea3822d1bf18acbd7))
- **Timeline:** Add `aria-label` to each week ([87c9186](https://github.com/Royal-Navy/design-system/commit/87c91863ea986657cdba68383dfa12f679b0d8e5))
- **Timeline:** Add accessibility roles ([7fab444](https://github.com/Royal-Navy/design-system/commit/7fab4447eca1e8df6355e6e9b705e228dae6bb33))
- **Timeline:** Add aria-label to event ([7421639](https://github.com/Royal-Navy/design-system/commit/7421639bdef7f09a372fc78600de25994b772b22))

# [2.11.0](https://github.com/Royal-Navy/design-system/compare/2.10.0...2.11.0) (2020-07-21)

### Bug Fixes

- **Checkbox Enhanced:** Change name from Card to prevent confusion ([246476c](https://github.com/Royal-Navy/design-system/commit/246476c9d4cf44b5c62a4d3788f2285c226323e5))
- **DatePicker:** Adjust picker placements ([0c2f3fd](https://github.com/Royal-Navy/design-system/commit/0c2f3fd69ae70476b8ab05768baeef6551be0695))
- **DatePicker:** Fix content overflow issue ([ed62878](https://github.com/Royal-Navy/design-system/commit/ed62878245b0fca28fa7599f09f18095f3124f95))
- **Docsite:** Update contact email ([512bda3](https://github.com/Royal-Navy/design-system/commit/512bda32338dcda1db615bb3a09e530efe6731d7))
- **List:** Correct type of ListItem children ([dd27590](https://github.com/Royal-Navy/design-system/commit/dd2759088bb9bd66112e380c9596469d24eed35d))
- **Pagination:** Use distinct keys ([4fdcd82](https://github.com/Royal-Navy/design-system/commit/4fdcd82f0f541dda9175538b1df0ffdbf6f27a31))
- **Radio Enhanced:** Change name from Card to prevent confusion ([1da32b3](https://github.com/Royal-Navy/design-system/commit/1da32b39113c482aa9b479ac41900fea519d5041))
- **Switch:** minor error setting Switch option key ([21bc438](https://github.com/Royal-Navy/design-system/commit/21bc4389b024126357fc88878c89f115329e9611))
- **Timeline:** Improve behaviour when bounding by start and end date ([025edbb](https://github.com/Royal-Navy/design-system/commit/025edbb121d120f0ce45a7dd502f136b5ceea615))

### Features

- **Breadcrumb:** Add aria attributes ([b5fe350](https://github.com/Royal-Navy/design-system/commit/b5fe3501f526f249d16863624a75b7314fca9758))
- **Button:** Add `aria-hidden` to icon ([eda11d7](https://github.com/Royal-Navy/design-system/commit/eda11d7078890e8adb91bdcf75c91fe3e3b3c07c))
- **ButtonGroup:** Add role attribute ([c2fa8a0](https://github.com/Royal-Navy/design-system/commit/c2fa8a06066dbfb6f4b625a991fb7299a6fcd99d))
- **Checkbox Enhanced:** Add documentation ([1159d81](https://github.com/Royal-Navy/design-system/commit/1159d814a0e19ad85d50c79903582016094878c4))
- **DataList:** Add aria attributes ([62faccd](https://github.com/Royal-Navy/design-system/commit/62faccd43750b9282c82a53e4b9ee0022972a3d4))
- **DatePicker:** Add ability to set initial open state ([31b9d30](https://github.com/Royal-Navy/design-system/commit/31b9d309bce62a41524f3b4f211b97f779362029))
- **DatePicker:** Add accessibility attributes ([1a3cb7a](https://github.com/Royal-Navy/design-system/commit/1a3cb7a59824f15db9529ac1ba2a4b34f117e4b6))
- **Dialog:** Add accessibility attributes ([d358951](https://github.com/Royal-Navy/design-system/commit/d3589517b0b228904852e93529a61d209031589f))
- **Dismissible Banner:** add design documentation ([fab03bb](https://github.com/Royal-Navy/design-system/commit/fab03bbb196ba51d29887f3daa385cfdecf2977d))
- **FloatingBox:** Add `role` to interface ([3f62804](https://github.com/Royal-Navy/design-system/commit/3f628045c777f3962da60a7d1416d6d35d5fca92))
- **FloatingBox:** Add role attribute ([d122106](https://github.com/Royal-Navy/design-system/commit/d12210675364997e6c027c4a61fda5d23a30c5b6))
- **FloatingBox:** Drill additional arbitrary props ([1f29a28](https://github.com/Royal-Navy/design-system/commit/1f29a2886a9bafbfcf6f522a5c185e9ee6e3b463))
- **List:** Add basic component ([b30d8f0](https://github.com/Royal-Navy/design-system/commit/b30d8f03a14d56e5713b6b4d347db3062f88d116))
- **List:** Show warning if overwriting props ([a1dde81](https://github.com/Royal-Navy/design-system/commit/a1dde812e260c90201d8f5f4c20743aa0815e062))
- **Masthead:** Add accessibility for search ([10a8b32](https://github.com/Royal-Navy/design-system/commit/10a8b320b3e42a7e1b6f7d7bb6e424f6bc3e47a4))
- **Masthead:** Add aria attributes to nav ([f6050c8](https://github.com/Royal-Navy/design-system/commit/f6050c8fe5c16e6503799a21bf361bea090ce88d))
- **Masthead:** Add notifications a11y attributes ([2391e1b](https://github.com/Royal-Navy/design-system/commit/2391e1b47432d6b723639f56c7b81659c1382d4f))
- **Masthead:** Add roles for accessibility ([074478a](https://github.com/Royal-Navy/design-system/commit/074478af7e6f6e211453b4d9c1323c898dcef81b))
- **Modal:** Add accessibility attributes ([f7cdacc](https://github.com/Royal-Navy/design-system/commit/f7cdaccb23be77e052e268d6ed45cd5b12d27180))
- **NumberInput:** Add aria attributes ([3d00867](https://github.com/Royal-Navy/design-system/commit/3d00867574fb6923f82395d12a6db1af5109f7da))
- **Pagination:** Add aria attributes ([fdf7087](https://github.com/Royal-Navy/design-system/commit/fdf7087981b2dc94bd6d8a6463eaf36a3144e0ec))
- **Popover:** Add aria attributes ([876f0bb](https://github.com/Royal-Navy/design-system/commit/876f0bbd12031b655556b2c9b0ce21a346ed9e33))
- **Radio Enhanced:** Add documentation ([07ab6d0](https://github.com/Royal-Navy/design-system/commit/07ab6d007811d90106e8afa48833d8caa863ed68))
- **RangeSlider:** Set `aria-hidden` on icons ([ac9be01](https://github.com/Royal-Navy/design-system/commit/ac9be01be26acbf5952f7001049b0c51f6cc9403))
- **ScrollButton:** Add aria attributes ([c8f2d4d](https://github.com/Royal-Navy/design-system/commit/c8f2d4dfde2d6180249a52ee0a84dd0ab32b86a2))
- **Searchbar:** Add attributes for search ([61b8b93](https://github.com/Royal-Navy/design-system/commit/61b8b9370f2092aed5848534b55ffccde3239e5a))
- **Sidebar:** Add aria-hidden attribute to icons ([fbd32eb](https://github.com/Royal-Navy/design-system/commit/fbd32eb7849e37507a58c5e854cbb99ecfee2f33))
- **Sidebar:** Add notification aria attributes ([8d61717](https://github.com/Royal-Navy/design-system/commit/8d61717b7b62e310023ded78b57c4e0b054c0b2a))
- **Table:** Set `aria-sort` when sorting ([a284dc0](https://github.com/Royal-Navy/design-system/commit/a284dc0ff0da9fcec55bb4d3e4467ab75dd37b78))
- **Table:** Set `role` to `grid` ([e61c11d](https://github.com/Royal-Navy/design-system/commit/e61c11df16a86beee6640aa7c2dcd49742713957))
- **TabSet:** Add roles to components ([4e37b1d](https://github.com/Royal-Navy/design-system/commit/4e37b1d1f731929c940a2787ddacb321501d90fd))
- **TabSet:** Apply unique aria IDs to tabs ([86ab25f](https://github.com/Royal-Navy/design-system/commit/86ab25fc2f4051cb1e376bb06924f20cb92931d3))
- **TabSet:** Set `tabIndex` and `aria-hidden` based on active ([d6358db](https://github.com/Royal-Navy/design-system/commit/d6358db341b5700483107dd8d189430db097118a))
- **Toast:** Add aria attributes ([4796b82](https://github.com/Royal-Navy/design-system/commit/4796b82373bd458135c16c88fcb928e1e3e2add8))
- **Tooltip:** Add accessibility attributes ([3d15606](https://github.com/Royal-Navy/design-system/commit/3d15606820fb47a08acda168c4c3e2d8b277fe6d))

# [2.10.0](https://github.com/Royal-Navy/design-system/compare/2.8.0...2.10.0) (2020-07-09)

### Bug Fixes

- **Badge:** Add ability to drill arbitrary props ([ca7d1ca](https://github.com/Royal-Navy/design-system/commit/ca7d1ca97698da383eb77c9b1369f35363f306b5))
- **Build:** Remove unused flag with typo ([f051716](https://github.com/Royal-Navy/design-system/commit/f051716738b041deb41f1ed595c73d6718f4956d))
- **Button:** Replace use of `unset` ([42abf7b](https://github.com/Royal-Navy/design-system/commit/42abf7bc0bb26a9e328207f73e0457e437106ba1))
- **Checkbox:** Set explicit font-size for checkmark ([a0a5a96](https://github.com/Royal-Navy/design-system/commit/a0a5a9622e8e4989b9eb7c8721e0dbb482d906af))
- **DataList:** Use `auto` over `unset` ([db4f524](https://github.com/Royal-Navy/design-system/commit/db4f524815b003065f6253789a48faaa23b2b9cb))
- **DatePicker:** Adjust placement positioning ([fdfc721](https://github.com/Royal-Navy/design-system/commit/fdfc72147b277855d9bfd13deded54ba8a1ca6e3))
- **DatePicker:** Make dropdown button open/close picker ([2c4d252](https://github.com/Royal-Navy/design-system/commit/2c4d25253e50e44e00495dae26101bb9c396a1c7))
- **DatePicker:** Prevent other fields losing focus ([c7ca5b2](https://github.com/Royal-Navy/design-system/commit/c7ca5b2e3989489dd9e564969e8bc1c9eec6f8bc))
- **DatePicker:** Replace grid with flexbox ([da462b5](https://github.com/Royal-Navy/design-system/commit/da462b5fb2c02dbb710affc72ea98bb47e231e5e))
- **DatePicker:** Set Input field to readOnly ([74ce275](https://github.com/Royal-Navy/design-system/commit/74ce2753e1aaf6a589737ca5fab2fdce5d0235ad))
- **DatePicker:** Upgrade `@datepicker-react/hooks` ([24bc4d2](https://github.com/Royal-Navy/design-system/commit/24bc4d22ac566601f58252dad8571fa9f9dca6bc))
- **DocsSite:** Reference to `Form` instead of `form` ([112f3c1](https://github.com/Royal-Navy/design-system/commit/112f3c19e48ef5cc01463bbd59807671a72f84f9))
- **FloatingBox:** Replace use of `unset` ([f21ff7c](https://github.com/Royal-Navy/design-system/commit/f21ff7cecbbb8edcd265d31bbd297b975e5defc8))
- **Fonts:** Improve browser coverage ([5159d1f](https://github.com/Royal-Navy/design-system/commit/5159d1f9ac00b7dc025a83eb4f0c789e03af1db2))
- **Formik:** Move to `dependencies` ([3d8d681](https://github.com/Royal-Navy/design-system/commit/3d8d6818f8eda60a97d93a43e6188edcd982b08f))
- **IconLibrary:** Replace fills with `CurrentColor` magic string ([42de734](https://github.com/Royal-Navy/design-system/commit/42de7343230b3764aa49944909e691d946ff68d4))
- **IconLibrary:** Update icon source files ([f9cfb07](https://github.com/Royal-Navy/design-system/commit/f9cfb07db329c1ca877a093d5ed8f324b253e886))
- **Modal:** Fix font weight and button alignment ([3581761](https://github.com/Royal-Navy/design-system/commit/35817619d48749a0b88ecb34c1ab8e82775f3124))
- **Packages:** Update missing repository config ([6e7354d](https://github.com/Royal-Navy/design-system/commit/6e7354df7f007a4a050f5ecb27a3f204347bd322))
- **ReactComponentLibrary:** Update types post lint config upgrade ([8c28712](https://github.com/Royal-Navy/design-system/commit/8c28712dea78d8708b2884903c2e8df11b5bc32e))
- **Release:** Fix release notes ([b767180](https://github.com/Royal-Navy/design-system/commit/b7671803bd1e77c2900e1c3d8b144be0a645748e))
- **Release:** Remove redundant script ([eab3f8d](https://github.com/Royal-Navy/design-system/commit/eab3f8d1096fcc310bd38c931349a4af17c69669))
- **Security:** Resolve latest Lodash ([42cb150](https://github.com/Royal-Navy/design-system/commit/42cb1508e608d705939af9d7ae2392e049c63411))
- **TextInput:** Reduce error message spacing ([cd8a043](https://github.com/Royal-Navy/design-system/commit/cd8a043cf1c64b37e846928820d91c4ade14ec3c))
- **Timeline:** Add missing `range` prop ([1631041](https://github.com/Royal-Navy/design-system/commit/163104135553ce6166262770f2b21508b46b0916))
- **Timeline:** Cast to array if single row ([9b801d1](https://github.com/Royal-Navy/design-system/commit/9b801d1a85510de8e6e4791e63d05b861dcc3375))
- **Timeline:** Conditionally render TimelineSide headings ([8a9f3ea](https://github.com/Royal-Navy/design-system/commit/8a9f3eab00ff3b7ce410baed5275c7ce1bf1bb16))
- **Timeline:** Fix extraction of root Timeline children ([be7765f](https://github.com/Royal-Navy/design-system/commit/be7765f60e7c932cac97805530e29df37f906129))
- **Timeline:** Remove duplicate `main` ([ae525b8](https://github.com/Royal-Navy/design-system/commit/ae525b8553e33ffb0ce065d8736073bd75a794fd))
- **Timeline:** Remove end date extension ([036b04c](https://github.com/Royal-Navy/design-system/commit/036b04c0ee24921052c3258dccee397631de71d7))
- **Timeline:** Set correct `displayName` ([50cd1fe](https://github.com/Royal-Navy/design-system/commit/50cd1fec2d39e09d3bc13ce638d8f147d1099a8e))
- **Timeline:** Set reliable `key` for children ([64eedb5](https://github.com/Royal-Navy/design-system/commit/64eedb50d39a3854053c564baff1b6dcb27fcc50))

### Features

- **Accessibility:** Associate error with field ([3670229](https://github.com/Royal-Navy/design-system/commit/36702290e8813e2be2b94ea7b847f5661f9d5339))
- **Alert:** Add accessibility attributes ([1d4f36c](https://github.com/Royal-Navy/design-system/commit/1d4f36c77b3d021b0f8915ee4f2473b0331db7a1))
- **Button:** Increase Tertiary Danger button text to pass a11y ([475bedf](https://github.com/Royal-Navy/design-system/commit/475bedf799f111fe87f38b1f2653b420acc8eaef))
- **Checkbox:** Enable ability to forward ref ([5fbe02f](https://github.com/Royal-Navy/design-system/commit/5fbe02fee2072cb71344f083c092688f70f51866))
- **CheckboxCard:** Implement base CheckboxCard ([8c4c33e](https://github.com/Royal-Navy/design-system/commit/8c4c33e6b68f67b0478e8b753b19495a0e24c147))
- **CRATemplateRoyalNavy:** Create CRA template ([ff818bb](https://github.com/Royal-Navy/design-system/commit/ff818bbd816e7eab18eb4e77dc19b33a20283488))
- **DismissableBanner:** Add default component ([86f9086](https://github.com/Royal-Navy/design-system/commit/86f908636f7e6ea44aef4e85b99d7fe9898b3b14))
- **DismissibleBanner:** Add arbitrary content ([0f8f385](https://github.com/Royal-Navy/design-system/commit/0f8f385866e75869080852747e9645f1cd0bedad))
- **DismissibleBanner:** Hide checkbox ([493b08f](https://github.com/Royal-Navy/design-system/commit/493b08f235793147a7db199d2ec5499d8e833e4c))
- **FormGroup:** Add ability to group fields ([8e9acbc](https://github.com/Royal-Navy/design-system/commit/8e9acbcf18dba933244b34bf9a4351d4f6bed1e6))
- **Helpers:** Add `getId` helper ([4185d07](https://github.com/Royal-Navy/design-system/commit/4185d07791cab77537fe3009c6d4ddafa706a719))
- **IconLibrary:** Add silhouettes ([1792ffc](https://github.com/Royal-Navy/design-system/commit/1792ffc473f178bba5c7005a7b1feb6c81736391))
- **IconLibrary:** Replace fills with `CurrentColor` magic string ([7518bcd](https://github.com/Royal-Navy/design-system/commit/7518bcdccaf40f0fd7697b7f175cb612f4cd3cb0))
- **Masthead:** Add ability to have no service logo ([d61a90e](https://github.com/Royal-Navy/design-system/commit/d61a90eb2cee7b1feac0db3e2c02859c7a64d180))
- **Masthead:** Add avatar links ([8a957ac](https://github.com/Royal-Navy/design-system/commit/8a957ac71f550d7ad977933dab6bcdbfedef6c38))
- **Masthead:** Integrate reusable sheet option ([4727bfb](https://github.com/Royal-Navy/design-system/commit/4727bfb41d91add7825e3fb086cc979ef4aa3278))
- **Masthead:** Warn when using link prop ([0604555](https://github.com/Royal-Navy/design-system/commit/060455595a6b47c653d3ee2358ed4db8f993d43a))
- **Nav:** Add styles to counter bleeding global styles ([c043d26](https://github.com/Royal-Navy/design-system/commit/c043d26426d45c68f0232319ae8b8deae49864ca))
- **Number Input:** Increase label contrast for a11y ([a6ede52](https://github.com/Royal-Navy/design-system/commit/a6ede5248c9431932f187c2cd85ebf61b0506280))
- **NumberInput:** Add ability to append unit ([4707734](https://github.com/Royal-Navy/design-system/commit/47077346bdd62ba0ce084c281dce6b07b2b7ac50))
- **NumberInput:** Add prop to condense component ([2beeb94](https://github.com/Royal-Navy/design-system/commit/2beeb94965fc3232a1a01e70054d209cc4ce16e6))
- **NumberInput:** Add unit before ([b9af393](https://github.com/Royal-Navy/design-system/commit/b9af393a088bef385302e57fbd409e9bd0ee2477))
- **Radio:** Enable ability to forward ref ([eaf320d](https://github.com/Royal-Navy/design-system/commit/eaf320d884d0dd9b4e8d9b4262a9bdcdc77cc69d))
- **Radio:** Set role and aria-checked ([294950a](https://github.com/Royal-Navy/design-system/commit/294950a2e0ffdfea9dea6f729fa8aca84c67aee5))
- **RadioCard:** Implement base RadioCard ([1e32670](https://github.com/Royal-Navy/design-system/commit/1e32670f60d5dca4dab1f0d2be4b53471de66678))
- **RangeSlider:** Add threshold functionality ([09e774d](https://github.com/Royal-Navy/design-system/commit/09e774dc559d668b4e957b9b158daea13080ce5c))
- **RangeSlider:** Increase label contrast for a11y ([a29813c](https://github.com/Royal-Navy/design-system/commit/a29813c8074939d69635ad138d505b65fe090ba0))
- **Select:** Increase label contrast for a11y ([96e19b0](https://github.com/Royal-Navy/design-system/commit/96e19b0dc3f6ce82d3b1bb565295099dee304fba))
- **Sidebar:** Integrate reusable sheet option ([b300ecd](https://github.com/Royal-Navy/design-system/commit/b300ecdd6fe80d72b595f03aab77b6a544c91dee))
- **Switch:** Add new design to improve a11y ([cb7ac88](https://github.com/Royal-Navy/design-system/commit/cb7ac8812e8902d13e0a30b6824b274575297390))
- **Tab Set:** Fix colour contrast of inactive tabs for a11y ([6fb48e1](https://github.com/Royal-Navy/design-system/commit/6fb48e1eaad24b87c2899121abe9ced29b2caf8a))
- **Text Input:** Increase label contrast for a11y ([a15da38](https://github.com/Royal-Navy/design-system/commit/a15da3859a8c098baf77539caecc52c138560574))
- **Textarea:** Increase label contrast for a11y ([511407a](https://github.com/Royal-Navy/design-system/commit/511407a0670fbad4966c538c6fbea0568691709b))
- **Timeline:** Add ability to bound by two dates ([e9b67f4](https://github.com/Royal-Navy/design-system/commit/e9b67f4468e06e6d00a75141934bf705f462c35c))
- **Toast:** Increase time and close button contrast for a11y ([1b41c76](https://github.com/Royal-Navy/design-system/commit/1b41c769a3e98ac16a17c9b79a8aef8b183ecdbd))
- **TopLevelNavigation:** Create sheet abstraction ([2f1ada7](https://github.com/Royal-Navy/design-system/commit/2f1ada73380b0c5787f79c4ffb981c25a5677fe7))

# [2.8.0](https://github.com/Royal-Navy/design-system/compare/2.7.0...2.8.0) (2020-06-04)

### Bug Fixes

- **Pagination:** Assign keys to page numbers ([e2cfb2c](https://github.com/Royal-Navy/design-system/commit/e2cfb2c7963d8e0c4d5e288ec6602f801005b836))
- **Security:** Update dependencies to reduce vulnerabilities ([32754b9](https://github.com/Royal-Navy/design-system/commit/32754b95afe6953148913f18f8f76355388e9dae))
- **Security:** Update dependencies to reduce vulnerabilities ([1206637](https://github.com/Royal-Navy/design-system/commit/1206637919e526324f4ecde547f5129fadb4b115))
- **Security:** Update dependencies to reduce vulnerabilities ([73a8a31](https://github.com/Royal-Navy/design-system/commit/73a8a31bec6e29ba51c43e422dbf415eeea79cb9))
- **Select:** Add ability to drill data-testid ([46aabf3](https://github.com/Royal-Navy/design-system/commit/46aabf341798535dd0b09c3639694e824915d95d))
- **TabSet:** Explicitly set tab background ([4ab1dbe](https://github.com/Royal-Navy/design-system/commit/4ab1dbe8380a821679ee256568a80a378c9d4516))
- **Timeline:** Export TIMELINE_ACTIONS ([926694d](https://github.com/Royal-Navy/design-system/commit/926694d22d74b3ddbdf5b9e76ef46b920856148c))
- **Typography:** Set <p>, <ol>, and <li> to the same size. Fixes [#456](https://github.com/Royal-Navy/design-system/issues/456) ([3c124cc](https://github.com/Royal-Navy/design-system/commit/3c124ccdbb53facbbe21323ccac79a21d108299d))

### Features

- **Alert:** Improve colour contrast to pass A11y checks ([f419c54](https://github.com/Royal-Navy/design-system/commit/f419c54259a13c5e194e5c04f0191634bd7faf3e))
- **Badge:** Increase colour contrasts to pass a11y checks ([22601e9](https://github.com/Royal-Navy/design-system/commit/22601e9fe1352c9236468787b003cb9e32539a43))
- **Button:** Remove gradient to improve a11y ([855fd0c](https://github.com/Royal-Navy/design-system/commit/855fd0c7348d110b27a84cd23704156b8a6cddf0))
- **ButtonGroup:** Reuse button size constant ([7f7ce6a](https://github.com/Royal-Navy/design-system/commit/7f7ce6ad50234acfcbfa4ee0a6e21049daf277bd))
- **Date Picker:** Increase label colour contrast for a11y ([580e952](https://github.com/Royal-Navy/design-system/commit/580e9521eb3dbfb6be5de666c013237eb7a5477e))
- **DocsSite:** Add Timeline framework docs ([3194f9d](https://github.com/Royal-Navy/design-system/commit/3194f9d657c1ea2e5e79732501231f355b1b27d5))
- **Drawer:** Replace unicode close icon for icon library SVG ([6412efd](https://github.com/Royal-Navy/design-system/commit/6412efde696cc98c5c34c85831d2231526080baf))
- **IconLibrary:** Add ability to set explicit size ([1adfd94](https://github.com/Royal-Navy/design-system/commit/1adfd944345537c5622ed289cdbf95e8c8acf13b))
- **Masthead:** Increase inactive tab contrast for a11y ([c2b68f5](https://github.com/Royal-Navy/design-system/commit/c2b68f52a42591b35091fc4b5d1041574eed7db5))
- **Pagination:** Adjust pagination design to match Sketch file ([24f1d11](https://github.com/Royal-Navy/design-system/commit/24f1d112bf4c392ecf3ee5298c160a6edf9ac362))
- **Sketch:** Update docs site version of Sketch Library ([285149e](https://github.com/Royal-Navy/design-system/commit/285149ef5be494b33a3418d163b148270c586d42))
- **Switch:** Add constants ([25bd4b8](https://github.com/Royal-Navy/design-system/commit/25bd4b8ee883c357246d02bb445c7083632e03f1))
- **Tooltip:** Add constants ([7d4b399](https://github.com/Royal-Navy/design-system/commit/7d4b399a62296bca622ac719b45436da7b4c0d4d))

# [2.7.0](https://github.com/Royal-Navy/design-system/compare/2.6.0...2.7.0) (2020-05-14)

### Bug Fixes

- Replace references to "Standards" ([bebc5cd](https://github.com/Royal-Navy/design-system/commit/bebc5cd920b0ae959185f4b754ddbf7fa1ad7d4f))
- **masthead:** Decrease font size of navigation link ([66bd14a](https://github.com/Royal-Navy/design-system/commit/66bd14a3d2b34711bc8df749ff38871eea0f32c5))
- Move link colour ([f26ea47](https://github.com/Royal-Navy/design-system/commit/f26ea47b3a94b75c0e8d78cfe9fc865cec423836))
- update email address ([e568d5f](https://github.com/Royal-Navy/design-system/commit/e568d5f0ec77e1cbb1ad77e43ce45859dbb00c0a))
- Update license ([1eae374](https://github.com/Royal-Navy/design-system/commit/1eae3744954e14f7badfc210850fecc98ac57a08))
- **range slider:** Publish Range Slider docs ([72f3fcd](https://github.com/Royal-Navy/design-system/commit/72f3fcd200979546dfd970be285f5b601a91cbfa))
- **timeline:** Generate correct number of calendar weeks ([38c6999](https://github.com/Royal-Navy/design-system/commit/38c699927aa880b825c20b1a2414eb55b284f568))
- **timeline:** Set z-index for custom TodayMarker example ([713b9c5](https://github.com/Royal-Navy/design-system/commit/713b9c5e30403b03a287cf2c85e25ce830bcbf55))

### Features

- **timeline:** Add TimelineRows render prop ([38d7ee3](https://github.com/Royal-Navy/design-system/commit/38d7ee3fbbdc5affb3e125c9eba2341dd445b67f))
- **timeline:** Enable sidebar in stories ([4990a3f](https://github.com/Royal-Navy/design-system/commit/4990a3f50844e0401814439216e20f4853af8f68))
- **timeline:** Expose Timeline to consumers ([0865d69](https://github.com/Royal-Navy/design-system/commit/0865d69b3cc8fd81e3bd213b9e539c377cffa4d6))
- **timeline:** Implement TimelineWeeks render prop ([fc0327e](https://github.com/Royal-Navy/design-system/commit/fc0327eb9103798b3622ef98c626be246816d325))

# [2.6.0](https://github.com/Royal-Navy/design-system/compare/2.5.0...2.6.0) (2020-05-05)

### Features

- **button:** Darken primary background to improve contrast levels ([47d5f9c](https://github.com/Royal-Navy/design-system/commit/47d5f9c9c62347d570fcb1d73b9e167c8f9436b3))
- **modal:** Add mobile dialog and modal versions ([849880a](https://github.com/Royal-Navy/design-system/commit/849880abf62c26e4e5281ade223772ce69d4857d))
- **readme:** Add roadmap links ([4184cdd](https://github.com/Royal-Navy/design-system/commit/4184cddd1a1dfcd5adb039d98fe28b8d09b9eb18))
- **timeline:** Add ability to display days ([19e5931](https://github.com/Royal-Navy/design-system/commit/19e59311dd386eb5018bf106039260989ae59100))
- **timeline:** Add ability to provide day width ([07c8aa5](https://github.com/Royal-Navy/design-system/commit/07c8aa5e0fde04f176764818c9fa250186cda2d8))
- **timeline:** Add render to TimelineEvent ([f3faf9b](https://github.com/Royal-Navy/design-system/commit/f3faf9b043f1717249b1597233f22d20af4d1381))
- **timeline:** Implement TimelineDays render prop ([f075a14](https://github.com/Royal-Navy/design-system/commit/f075a14deef65bf56e94d03b296afaf5ea2bd2cd))
- **timeline:** Implement TimelineMonths render prop ([60ea646](https://github.com/Royal-Navy/design-system/commit/60ea6462f4ef882c34ef9bec695feec719998b3f))
- **timeline:** Implement TimelineTodayMarker render prop ([872a758](https://github.com/Royal-Navy/design-system/commit/872a7587a18cfb786d1c18461015c3f178d1cee9))
- **timeline:** Start using compound components ([80bf84c](https://github.com/Royal-Navy/design-system/commit/80bf84caf461d438783e4651a715a59b60050877))
- **toast:** Update design to match Sketch toolkit ([804a96d](https://github.com/Royal-Navy/design-system/commit/804a96df848f3cd20c7cf82249914ddcd54674c8))

# [2.5.0](https://github.com/Royal-Navy/design-system/compare/2.4.0...2.5.0) (2020-04-22)

### Bug Fixes

- **data list:** Set initial expanded state ([417f56e](https://github.com/Royal-Navy/design-system/commit/417f56e0fd9bcd0805c279ea6beedeeb12dc69a3))
- **date picker:** centres calendar previous and next arrows. Fixes [#654](https://github.com/Royal-Navy/design-system/issues/654) ([de5be3a](https://github.com/Royal-Navy/design-system/commit/de5be3a713a1f6305929b490394a22791a1d7ba4))
- **docs site:** change footer links hover state. fixes [#796](https://github.com/Royal-Navy/design-system/issues/796) ([a27113b](https://github.com/Royal-Navy/design-system/commit/a27113b670d12ccbd2ac226cc1ccf76059d099e8))
- **drawer:** Use useEffect to manage visibility ([efbeff4](https://github.com/Royal-Navy/design-system/commit/efbeff4ea9fe9f25ba8235c232da793d1c027e4d))
- **sidebar:** Set initial open state ([17977a3](https://github.com/Royal-Navy/design-system/commit/17977a37b1284d539e21d3c16e166e04ffceaa67))
- **toast:** add background colour to component. Fixes [#783](https://github.com/Royal-Navy/design-system/issues/783) ([a038cd1](https://github.com/Royal-Navy/design-system/commit/a038cd1cdafea2e8146ebdd10c4f4c253be19807))

### Features

- **component library:** Implement Timeline ([59566fd](https://github.com/Royal-Navy/design-system/commit/59566fdab7d20e0ab126873d8f0af5d2f6e1d5b2))
- **popover:** Lighten border colour ([1632ba1](https://github.com/Royal-Navy/design-system/commit/1632ba17bb883b8ba70081f810748784258e6574))
- **tab set:** Update Tab Set design ([4f2d66a](https://github.com/Royal-Navy/design-system/commit/4f2d66a9941aa547fa3eb8ae330c6ab60693c4c6))

# [2.4.0](https://github.com/Royal-Navy/design-system/compare/2.3.0...2.4.0) (2020-04-15)

### Bug Fixes

- Remove decompress related packages ([409d778](https://github.com/Royal-Navy/design-system/commit/409d7788c12f257e278c51d2b08f9ec134d41850))
- **date picker:** Scope label z-index to component instance ([a09ae5e](https://github.com/Royal-Navy/design-system/commit/a09ae5eeb8947336d146eecc476348ffeb90b9ec))

### Features

- **component library:** Add ability to place icon to left of button ([b1862d9](https://github.com/Royal-Navy/design-system/commit/b1862d954708efac4fa8f3cc1c4eb2a2982385ef))
- **component library:** Fix README typo ([440bcb3](https://github.com/Royal-Navy/design-system/commit/440bcb32517258131c973883a6c8cfd0e3958b52))
- **eslint config:** Update README.md ([a64de3a](https://github.com/Royal-Navy/design-system/commit/a64de3a3769109a789fa516ea2bb66acb3d09567))
- **fonts:** Update README.md ([1d51c45](https://github.com/Royal-Navy/design-system/commit/1d51c45baccc36ba0ca995eef95b3182a8cfa13a))
- **icon library:** Update README ([86bfb3b](https://github.com/Royal-Navy/design-system/commit/86bfb3b2dac3a851724d4a2cb64bb8d90cdfe430))
- **progress indicator:** Add default component ([0933b04](https://github.com/Royal-Navy/design-system/commit/0933b04d7b2bad947c1ab8a997e6407962e4961d))
- **security:** Added SECURITY.md ([6116b3c](https://github.com/Royal-Navy/design-system/commit/6116b3ca98693d46b72316ac0d8d47ff1d38d9da))

# [2.3.0](https://github.com/Royal-Navy/design-system/compare/2.2.1...2.3.0) (2020-03-24)

### Bug Fixes

- **breadcrumbs:** match hover state to link hover state ([d9110ca](https://github.com/Royal-Navy/design-system/commit/d9110ca0e310b9a0fb2176ce34591d0257219d59))
- **data list:** remove overqualified selectors ([5d64db5](https://github.com/Royal-Navy/design-system/commit/5d64db5a6ca12caf6d28944e523af67664a1f160))
- Add chore prefix for automated dependencies ([6155513](https://github.com/Royal-Navy/design-system/commit/6155513c2cf108d1a34502cf6bfdeaa84336a3f0))
- Remove SVGR generated icon-library exports ([#723](https://github.com/Royal-Navy/design-system/issues/723)) ([335b8c4](https://github.com/Royal-Navy/design-system/commit/335b8c4c6bb88e3e633b8d8ab2e0a87e47957b68))
- Resolve 6.4.1 of acorn package ([8a37b4e](https://github.com/Royal-Navy/design-system/commit/8a37b4e454034315afc8069c35ded890a64f6696))
- Update labels in line with new scheme ([db89c94](https://github.com/Royal-Navy/design-system/commit/db89c94a3bc4af9719f99228e8d733be68455757))
- Use minimist 1.2.5 ([28b65c7](https://github.com/Royal-Navy/design-system/commit/28b65c7f755e0cc333d95d0ff95cb3cfbead6e4b))

### Features

- **breadcrumbs:** Add ability for one breadcrumb ([9338f17](https://github.com/Royal-Navy/design-system/commit/9338f1790d220f4190055dc76a58d4d9ba803775))
- **button group:** use z-index stacking for hover states ([b045449](https://github.com/Royal-Navy/design-system/commit/b0454490e494f4fa3e8d8c3ea985991b636f2994))
- **data list:** Add basic component ([db6a87b](https://github.com/Royal-Navy/design-system/commit/db6a87bfe137b60032ea72823e90fc88d9cc1dbe))
- **data list:** Add collapsible component ([414d4b2](https://github.com/Royal-Navy/design-system/commit/414d4b21312853d126a0a4012aff621f7f700114))
- **data list:** Add data list raw markup ([f02f4c8](https://github.com/Royal-Navy/design-system/commit/f02f4c8527e9da649885f1ba6b74945de1dd6ece))
- **date picker:** decrease padding to match sketch file ([2b61e20](https://github.com/Royal-Navy/design-system/commit/2b61e202aba9e7e4c729a52ca53ffce01d7a94a9))
- **phase banner:** increase font size to match Sketch file ([345c1fa](https://github.com/Royal-Navy/design-system/commit/345c1fa6dc7c0fbedfc570dc124d810ecf872cfc))
- add rn-form class to ensure checkboxes and radios line up in forms ([#697](https://github.com/Royal-Navy/design-system/issues/697)) ([6029969](https://github.com/Royal-Navy/design-system/commit/6029969244200fdef6de65322118791ab2fce11e))
- Alert component A11Y changes ([#678](https://github.com/Royal-Navy/design-system/issues/678)) ([2e6c2d2](https://github.com/Royal-Navy/design-system/commit/2e6c2d2326857ff47e6eb3c56c341267ee518e45))
- Badge Changes ([#682](https://github.com/Royal-Navy/design-system/issues/682)) ([2328ab7](https://github.com/Royal-Navy/design-system/commit/2328ab7e440cb03373c803153bb0f38015044cb4))
- Button component Changes ([#681](https://github.com/Royal-Navy/design-system/issues/681)) ([a82ad94](https://github.com/Royal-Navy/design-system/commit/a82ad9495d43dd07a2e62b3c90380e3185177be9))
- Card Frame ([#694](https://github.com/Royal-Navy/design-system/issues/694)) ([7007017](https://github.com/Royal-Navy/design-system/commit/7007017ac4b425c966cfe3fa54e83449eae0be3f))
- Select component improvements ([#716](https://github.com/Royal-Navy/design-system/issues/716)) ([97b8dbb](https://github.com/Royal-Navy/design-system/commit/97b8dbbd84187cefde8367ba8cfaee43dfd8aed8)), closes [#509](https://github.com/Royal-Navy/design-system/issues/509)

## [2.2.1](https://github.com/Royal-Navy/design-system/compare/2.2.0...2.2.1) (2020-03-05)

# [2.2.0](https://github.com/Royal-Navy/design-system/compare/2.1.1...2.2.0) (2020-02-24)

### Bug Fixes

- add ability to inject custom CardFrame className ([d48b73d](https://github.com/Royal-Navy/design-system/commit/d48b73d3e3b2b0783e19943626458013c3214dd8))
- add storybook webpack config to bundle fonts ([c3ef578](https://github.com/Royal-Navy/design-system/commit/c3ef5784d9167e99e5716bc7691c2fc27de61e0e))
- correct typo in test ([ff67621](https://github.com/Royal-Navy/design-system/commit/ff67621ecc63cacb0b1e414adabf622cac024e82))

## [2.1.1](https://github.com/Royal-Navy/design-system/compare/2.1.0...2.1.1) (2020-01-30)

# [2.1.0](https://github.com/Royal-Navy/design-system/compare/2.1.0-alpha.0...2.1.0) (2020-01-30)

# [2.1.0-alpha.0](https://github.com/Royal-Navy/design-system/compare/2.0.1...2.1.0-alpha.0) (2020-01-28)

## [2.0.1](https://github.com/Royal-Navy/design-system/compare/2.0.0...2.0.1) (2020-01-21)

# [2.0.0](https://github.com/Royal-Navy/design-system/compare/2.0.0-alpha.2...2.0.0) (2020-01-14)

# [2.0.0-alpha.2](https://github.com/Royal-Navy/design-system/compare/2.0.0-alpha.1...2.0.0-alpha.2) (2020-01-14)

# [2.0.0-alpha.1](https://github.com/Royal-Navy/design-system/compare/2.0.0-alpha.0...2.0.0-alpha.1) (2020-01-14)

# [2.0.0-alpha.0](https://github.com/Royal-Navy/design-system/compare/1.10.0...2.0.0-alpha.0) (2020-01-13)

# [1.10.0](https://github.com/Royal-Navy/design-system/compare/1.9.0...1.10.0) (2019-12-18)

# [1.9.0](https://github.com/Royal-Navy/design-system/compare/1.8.0...1.9.0) (2019-12-10)

# [1.8.0](https://github.com/Royal-Navy/design-system/compare/1.7.0...1.8.0) (2019-11-25)

# [1.7.0](https://github.com/Royal-Navy/design-system/compare/1.6.1...1.7.0) (2019-11-13)

## [1.6.1](https://github.com/Royal-Navy/design-system/compare/1.6.0...1.6.1) (2019-10-28)

# [1.6.0](https://github.com/Royal-Navy/design-system/compare/1.5.0...1.6.0) (2019-10-24)

# [1.5.0](https://github.com/Royal-Navy/design-system/compare/1.4.0...1.5.0) (2019-10-16)

# [1.4.0](https://github.com/Royal-Navy/design-system/compare/1.3.0...1.4.0) (2019-10-01)

# [1.3.0](https://github.com/Royal-Navy/design-system/compare/1.2.1...1.3.0) (2019-09-19)

## [1.2.1](https://github.com/Royal-Navy/design-system/compare/1.2.0...1.2.1) (2019-09-05)

# [1.2.0](https://github.com/Royal-Navy/design-system/compare/1.1.2...1.2.0) (2019-09-04)

## [1.1.2](https://github.com/Royal-Navy/design-system/compare/1.1.1...1.1.2) (2019-09-04)

## [1.1.1](https://github.com/Royal-Navy/design-system/compare/1.1.0...1.1.1) (2019-08-21)

# [1.1.0](https://github.com/Royal-Navy/design-system/compare/1.0.2...1.1.0) (2019-08-19)

## [1.0.2](https://github.com/Royal-Navy/design-system/compare/1.0.1...1.0.2) (2019-08-01)

### Reverts

- Revert "Disable vue-component-library jobs in CircleCI config" ([e61ff60](https://github.com/Royal-Navy/design-system/commit/e61ff60b45146bea8e527527751d5d14e5db24aa))
- Revert "Move vue-component-library to deprecated" ([c2ff867](https://github.com/Royal-Navy/design-system/commit/c2ff8670d521565ae95430f329edf98a4d3d7033))

# 0.1.0 (2019-03-15)
