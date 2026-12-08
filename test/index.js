const tester = require("tester")
    , urlLocal = require("..")
    ;

tester.describe("url-local", t => {
    t.should("detect relative paths as local", () => {
        t.expect(urlLocal("path/to/some/file")).toBe(true);
        t.expect(urlLocal("./file")).toBe(true);
        t.expect(urlLocal("../file")).toBe(true);
    });

    t.should("detect Unix-like (Linux/macOS) paths as local", () => {
        t.expect(urlLocal("/home/user/file")).toBe(true);
        t.expect(urlLocal("/Users/user/Desktop")).toBe(true);
        t.expect(urlLocal("~/file")).toBe(true);
    });

    t.should("detect Windows paths as local", () => {
        t.expect(urlLocal("C:\\Users\\IonicaBizau\\Desktop")).toBe(true);
        t.expect(urlLocal("c:\\foo")).toBe(true);
        t.expect(urlLocal("D:/Users/IonicaBizau")).toBe(true);
        t.expect(urlLocal("d:/")).toBe(true);
        t.expect(urlLocal("\\\\server\\share\\file")).toBe(true);
    });

    t.should("detect file:// urls as local", () => {
        t.expect(urlLocal("file://path/to/some/file")).toBe(true);
        t.expect(urlLocal("file:///home/user/file")).toBe(true);
    });

    t.should("detect remote urls as not local", () => {
        t.expect(urlLocal("http://ionicabizau.net")).toBe(false);
        t.expect(urlLocal("https://example.com/foo")).toBe(false);
        t.expect(urlLocal("ftp://example.com/foo")).toBe(false);
        t.expect(urlLocal("ssh://git@github.com/foo/bar")).toBe(false);
        t.expect(urlLocal("git@github.com:foo/bar.git")).toBe(false);
    });

    t.should("return null for non-string inputs", () => {
        t.expect(urlLocal(null)).toBe(null);
        t.expect(urlLocal(undefined)).toBe(null);
        t.expect(urlLocal(42)).toBe(null);
        t.expect(urlLocal({})).toBe(null);
    });
});
