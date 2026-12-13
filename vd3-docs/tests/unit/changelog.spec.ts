import { mount, RouterLinkStub } from "@vue/test-utils";
import { describe, expect, it } from "vitest";

import ChangelogPage from "@/pages/changelog.vue";

describe("package changelog", () => {
  it("shows one vd3-ui column and only v2.0.0", () => {
    const wrapper = mount(ChangelogPage, {
      global: { stubs: { RouterLink: RouterLinkStub } },
    });
    const columns = wrapper.findAll(".changelog-col");
    expect(columns).toHaveLength(1);
    expect(columns[0].text()).toContain("vd3-ui");
    const cards = columns[0].findAll(".version-card");
    expect(cards).toHaveLength(1);
    expect(cards[0].attributes("id")).toBe("vd3-2-0-0");
    expect(cards[0].text()).toContain("v2.0.0");
    expect(cards[0].text()).toContain("Latest");
    expect(wrapper.text()).not.toContain("@vanduo-oss/vd3-charts");
    expect(wrapper.text()).not.toContain("@vanduo-oss/vd3-flowchart");
    wrapper.unmount();
  });
});
