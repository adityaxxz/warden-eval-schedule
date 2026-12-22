# Warden practice fork

A fork of [austenstone/schedule](https://github.com/austenstone/schedule), used only to test Warden
(an agent that fixes breaking changes in major dependency upgrades). The default branch `eval-base`
is upstream at `2c30f53940309e8a68f2f7074e775d18e7b465f6`, the commit before the maintainer upgraded `@actions/core`. Renovate
proposes that upgrade; Warden's fixes and pull requests stay inside this fork. The upstream project
and its licence are unchanged; see the original repository for the real history.
