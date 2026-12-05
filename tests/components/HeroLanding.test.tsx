import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { HomeLandingShell } from "@/components/HomeLandingShell";

vi.mock("next/image", () => ({
  default: function MockImage({
    src,
    alt,
    className,
  }: {
    src: string;
    alt: string;
    className?: string;
  }) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={alt} className={className} />;
  },
}));

vi.mock("next/link", () => ({
  default: function MockLink({
    href,
    children,
    className,
  }: {
    href: string;
    children: React.ReactNode;
    className?: string;
  }) {
    return (
      <a href={href} className={className}>
        {children}
      </a>
    );
  },
}));

describe("HomeLandingShell (Navbar & Hero Section)", () => {
  it("renders the top navigation bar with botanical wordmark, 5 links, and right actions", () => {
    render(<HomeLandingShell />);

    expect(screen.getByText("REVERA CLINICS")).toBeInTheDocument();

    const homeLink = screen.getByRole("link", { name: "Home" });
    expect(homeLink).toHaveAttribute("aria-current", "page");
    expect(homeLink.className).toContain("font-semibold");

    expect(screen.getByRole("link", { name: "About" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Services" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Results" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Contact" })).toBeInTheDocument();

    expect(screen.getByRole("button", { name: "Select language" })).toHaveTextContent("EN");
    expect(screen.getByRole("link", { name: "Login" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Book Now" })).toBeInTheDocument();
  });

  it("renders the editorial hero messaging, dual CTAs, trust strip, and availability badge", () => {
    render(<HomeLandingShell />);

    expect(screen.getByText("NEW CAIRO · SHEIKH ZAYED")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      /Refined Beauty,\s*Rooted in Science\./
    );
    expect(
      screen.getByText(
        "Bespoke dermatology, aesthetic medicine, and wellness tailored to your natural radiance."
      )
    ).toBeInTheDocument();

    expect(screen.getByRole("link", { name: /Book Consultation/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Explore Services" })).toBeInTheDocument();

    expect(screen.getByText("4.5 ★")).toBeInTheDocument();
    expect(screen.getByText("Google Rating")).toBeInTheDocument();
    expect(screen.getByText("1,000+")).toBeInTheDocument();
    expect(screen.getByText("Reviews")).toBeInTheDocument();
    expect(screen.getByText("15+")).toBeInTheDocument();
    expect(screen.getByText("Years Excellence")).toBeInTheDocument();

    expect(screen.getByText("Next Available:")).toBeInTheDocument();
    expect(screen.getByText("Today, 2:00 PM · New Cairo")).toBeInTheDocument();
    expect(screen.getByRole("img")).toHaveAttribute("src", "/images/hero-reception.jpg");
  });

  it("switches language between English (LTR) and Arabic (RTL)", async () => {
    const user = userEvent.setup();
    const { container } = render(<HomeLandingShell />);

    const langButton = screen.getByRole("button", { name: "Select language" });
    await user.click(langButton);
    await user.click(screen.getByRole("option", { name: /العربية/ }));

    expect(container.firstChild).toHaveAttribute("dir", "rtl");
    expect(screen.getByText("عيادات ريفيرا")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Select language" })).toHaveTextContent("AR");
  });
});
