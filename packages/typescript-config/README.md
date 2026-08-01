# `typescript-config`

A set of configuration components for any type of typescript app or package. The configs are meant to be composed into a final config using the `extends` feature:

```json
// packages/my-package/tsconfig.json  (React package, runs in browser)
{
  "extends": [
    "@repo/tsconfig/base.json",
    "@repo/tsconfig/browser.json",
    "@repo/tsconfig/library-react.json"
  ]
}
```
