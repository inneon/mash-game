import { render, screen } from "@testing-library/vue";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import CategoryInput, { type CategoryInputProps } from "./CategoryInput.vue";
import type { CategoryDescription } from "../domain";

describe("CategoryInput.vue", () => {
  const buildProps = (
    overrides: Partial<CategoryInputProps> = {}
  ): CategoryInputProps => {
    const categoryDescription: CategoryDescription = "Car";
    return {
      category: {
        id: "0955485e-714f-4822-aaeb-0bf1f87490df",
        description: categoryDescription,
        options: [],
      },
      maxOptions: 4,
      onAdd: () => {},
      ...overrides,
    };
  };

  it("renders category description", () => {
    render(CategoryInput, {
      props: buildProps({
        category: {
          id: "7f7482d4-058f-4226-b6f7-822393100aba",
          description: "Car",
          options: [],
        },
      }),
    });
    const categoryDescription = screen.queryByText("Car");
    expect(categoryDescription).to.exist;
  });

  it("renders the options", () => {
    render(CategoryInput, {
      props: buildProps({
        category: {
          id: "7f7482d4-058f-4226-b6f7-822393100aba",
          description: "Car",
          options: [
            {
              id: "f9694712-aa5f-483c-9a03-800a9246d0c5",
              description: "Ford escort",
            },
            { id: "971f1d99-618e-45c7-a9f8-3961a43ae38b", description: "Mini" },
          ],
        },
      }),
    });
    const ford = screen.queryByText("Ford escort");
    expect(ford).to.exist;
    const mini = screen.queryByText("Mini");
    expect(mini).to.exist;
  });

  describe("Add option button", () => {
    it("shows the button if more options can be added", () => {
      render(CategoryInput, {
        props: buildProps({
          category: {
            id: "7f7482d4-058f-4226-b6f7-822393100aba",
            description: "Car",
            options: [
              {
                id: "f9694712-aa5f-483c-9a03-800a9246d0c5",
                description: "Ford escort",
              },
              {
                id: "971f1d99-618e-45c7-a9f8-3961a43ae38b",
                description: "Mini",
              },
            ],
          },
          maxOptions: 4,
        }),
      });

      const addOptionButton = screen.queryByText("Add Car option");
      expect(addOptionButton).to.exist;
    });

    it("hides the button if more options cannot be added", () => {
      render(CategoryInput, {
        props: buildProps({
          category: {
            id: "7f7482d4-058f-4226-b6f7-822393100aba",
            description: "Car",
            options: [
              {
                id: "f9694712-aa5f-483c-9a03-800a9246d0c5",
                description: "Ford escort",
              },
              {
                id: "971f1d99-618e-45c7-a9f8-3961a43ae38b",
                description: "Mini",
              },
            ],
          },
          maxOptions: 2,
        }),
      });

      const addOptionButton = screen.queryByText("Add Car option");
      expect(addOptionButton).not.to.exist;
    });

    it("calls onAdd when clicked", async () => {
      const onAdd = vi.fn();
      render(CategoryInput, {
        props: buildProps({
          onAdd,
        }),
      });

      const textInput = screen.getByPlaceholderText("Car option");
      await userEvent.type(textInput, "Mansion");
      const addOptionButton = screen.getByText("Add Car option");
      await userEvent.click(addOptionButton);

      expect(onAdd).toBeCalledWith("Mansion");
      expect((textInput as HTMLInputElement).value).toBe("");
    });
  });
});
