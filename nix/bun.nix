{
  pkgs,
  system,
  systems,
}:
let
  sources = {
    x86_64-linux = {
      name = "linux-x64-baseline";
      hash = "sha256-BL4tihsad/jyOuppmAJlt1jeRG7b1yls/0btO8m7Rw0=";
    };
    aarch64-linux = {
      name = "linux-aarch64";
      hash = "sha256-/VkDgE9igtUt7r4jNlS19MgEv/ytkUk/949dnjQVdm0=";
    };
    aarch64-darwin = {
      name = "darwin-aarch64";
      hash = "sha256-LGgx8Q2T8uu+IiAewU7Ks3JdLRQJ7f/uZbOtSfIIL3A=";
    };
  };
  # Stable 1.4.5 still excludes built-in lint. Pin a dated canary
  # with check, lint and fmt; verify each platform archive by hash.
in
pkgs.bun.overrideAttrs (
  final: previous: {
    version = "1.4.5-canary.20261216.1";
    src = pkgs.fetchurl {
      url = "https://registry.npmjs.org/@oven/bun-${sources.${system}.name}/-/bun-${sources.${system}.name}-${final.version}.tgz";
      hash = sources.${system}.hash;
    };
    sourceRoot = "package/bin";
    meta = previous.meta // {
      platforms = systems;
    };
  }
)
