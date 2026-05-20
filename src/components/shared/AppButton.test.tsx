import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Mail } from "lucide-react";
import { AppButton } from "./AppButton";

describe("AppButton", () => {
  // ── Rendering ──────────────────────────────────────────────────────────────

  it("renders children as its label", () => {
    render(<AppButton>Click me</AppButton>);
    expect(screen.getByRole("button", { name: /click me/i })).toBeInTheDocument();
  });

  it("renders a leftIcon when provided", () => {
    render(
      <AppButton leftIcon={<Mail data-testid="left-icon" />}>Send</AppButton>
    );
    expect(screen.getByTestId("left-icon")).toBeInTheDocument();
  });

  it("renders a rightIcon when provided", () => {
    render(
      <AppButton rightIcon={<Mail data-testid="right-icon" />}>Send</AppButton>
    );
    expect(screen.getByTestId("right-icon")).toBeInTheDocument();
  });

  // ── Loading state ──────────────────────────────────────────────────────────

  it("disables the button when loading is true", () => {
    render(<AppButton loading>Saving</AppButton>);
    expect(screen.getByRole("button")).toBeDisabled();
  });

  it("sets aria-busy when loading", () => {
    render(<AppButton loading>Saving</AppButton>);
    expect(screen.getByRole("button")).toHaveAttribute("aria-busy", "true");
  });

  it("hides icons and shows spinner while loading", () => {
    render(
      <AppButton loading leftIcon={<Mail data-testid="left-icon" />}>
        Send
      </AppButton>
    );
    // Spinner present, icon gone
    expect(screen.queryByTestId("left-icon")).not.toBeInTheDocument();
    expect(document.querySelector(".animate-spin")).toBeInTheDocument();
  });

  it("preserves the label text while loading", () => {
    render(<AppButton loading>Saving</AppButton>);
    expect(screen.getByText("Saving")).toBeInTheDocument();
  });

  // ── Disabled state ─────────────────────────────────────────────────────────

  it("disables the button when disabled prop is true", () => {
    render(<AppButton disabled>Click me</AppButton>);
    expect(screen.getByRole("button")).toBeDisabled();
  });

  // ── Interaction ────────────────────────────────────────────────────────────

  it("fires onClick when clicked and not disabled", async () => {
    const handleClick = vi.fn();
    render(<AppButton onClick={handleClick}>Click me</AppButton>);
    await userEvent.click(screen.getByRole("button"));
    expect(handleClick).toHaveBeenCalledOnce();
  });

  it("does not fire onClick when disabled", async () => {
    const handleClick = vi.fn();
    render(
      <AppButton disabled onClick={handleClick}>
        Click me
      </AppButton>
    );
    await userEvent.click(screen.getByRole("button"));
    expect(handleClick).not.toHaveBeenCalled();
  });

  it("does not fire onClick when loading", async () => {
    const handleClick = vi.fn();
    render(
      <AppButton loading onClick={handleClick}>
        Click me
      </AppButton>
    );
    await userEvent.click(screen.getByRole("button"));
    expect(handleClick).not.toHaveBeenCalled();
  });

  // ── Variants ───────────────────────────────────────────────────────────────

  it("accepts all expected variant values without throwing", () => {
    const variants = [
      "default",
      "secondary",
      "destructive",
      "outline",
      "ghost",
      "link",
      "brand",
    ] as const;

    variants.forEach((variant) => {
      expect(() =>
        render(<AppButton variant={variant}>{variant}</AppButton>)
      ).not.toThrow();
    });
  });

  // ── className passthrough ──────────────────────────────────────────────────

  it("merges additional classNames onto the button", () => {
    render(<AppButton className="custom-class">Click</AppButton>);
    expect(screen.getByRole("button")).toHaveClass("custom-class");
  });
});
