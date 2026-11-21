export const device = {
    small: `only screen and (max-width: 600px)`,
    medium: `(min-width: 601px) and (max-width: 900px)`,
    large: `(min-width: 901px ) and (max-width: 1200px)`,
    xlarge: `only screen and (min-width : 1201px)`,
    // Phones (portrait or landscape) and small tablets: the game board switches to its stacked layout
    compact: `(max-width: 768px), (max-height: 500px)`,
    // Landscape phones: very little height, so cards and the hand shrink further
    short: `(max-height: 500px)`,
    // Tablets in landscape and small laptops: too narrow for the 4-column desktop board
    tablet: `(min-width: 769px) and (max-width: 1200px) and (min-height: 501px)`
};