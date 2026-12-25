import pygame
import time

# --- Configuration ---
SCREEN_WIDTH = 800
SCREEN_HEIGHT = 800
DELAY = 0.5  # Seconds to pause between steps (adjust for speed)

# --- Colors (R, G, B) ---
WHITE = (255, 255, 255)
BLACK = (0, 0, 0)
GREY = (200, 200, 200)
DARK_GREY = (100, 100, 100)

# The domain of colors we can use for the map
MAP_COLORS = [
    (255, 100, 100),  # Red
    (100, 255, 100),  # Green
    (100, 100, 255)   # Blue
]

# --- Map Data (Australia Graph) ---
# Neighbors: Who touches whom?
australia_map = {
    "WA":  ["NT", "SA"],
    "NT":  ["WA", "SA", "Q"],
    "SA":  ["WA", "NT", "Q", "NSW", "V"],
    "Q":   ["NT", "SA", "NSW"],
    "NSW": ["Q", "SA", "V"],
    "V":   ["SA", "NSW"],
    "T":   []
}

# Screen Positions: Where to draw the circles
node_positions = {
    "WA":  (150, 300),
    "NT":  (350, 150),
    "SA":  (350, 450),
    "Q":   (550, 200),
    "NSW": (600, 400),
    "V":   (500, 530),
    "T":   (600, 580)
}

# Order of processing (to make the visualization easy to follow)
region_order = ["WA", "NT", "Q", "NSW", "V", "SA", "T"]

# --- Pygame Setup ---
pygame.init()
screen = pygame.display.set_mode((SCREEN_WIDTH, SCREEN_HEIGHT))
pygame.display.set_caption("Map Coloring Backtracking Visualization")
font = pygame.font.SysFont('Arial', 24, bold=True)

def draw_network(assignments, current_region=None):
    """
    Draws the graph state.
    assignments: Dictionary {Region: Color_Index}
    current_region: The region currently being considered (highlighted)
    """
    screen.fill(WHITE)

    # 1. Draw Connections (Edges)
    for region, neighbors in australia_map.items():
        start_pos = node_positions[region]
        for neighbor in neighbors:
            end_pos = node_positions[neighbor]
            pygame.draw.line(screen, DARK_GREY, start_pos, end_pos, 3)

    # 2. Draw Nodes (Regions)
    for region in region_order:
        pos = node_positions[region]
        
        # Determine Color
        if region in assignments:
            color_idx = assignments[region]
            fill_color = MAP_COLORS[color_idx]
        else:
            fill_color = GREY  # Uncolored
            
        # Draw Circle
        pygame.draw.circle(screen, fill_color, pos, 40)
        pygame.draw.circle(screen, BLACK, pos, 40, 3) # Outline

        # Draw Label (Region Name)
        text_surf = font.render(region, True, BLACK)
        text_rect = text_surf.get_rect(center=pos)
        screen.blit(text_surf, text_rect)

        # Highlight current processing node
        if region == current_region:
            pygame.draw.circle(screen, (255, 255, 0), pos, 45, 5) # Yellow Halo

    pygame.display.update()
    pygame.event.pump() # Keep window responsive

def is_safe(region, color_idx, assignments):
    """Checks if 'color_idx' conflicts with any neighbors of 'region'."""
    for neighbor in australia_map[region]:
        if neighbor in assignments:
            if assignments[neighbor] == color_idx:
                return False
    return True

def solve_coloring(idx, assignments):
    """
    Recursive Backtracking Function.
    idx: The index in 'region_order' we are currently trying to color.
    assignments: The current dictionary of colored regions.
    """
    
    # 1. Base Case: If we have colored all regions, Success!
    if idx == len(region_order):
        return True

    region_name = region_order[idx]

    # 2. Try every available color (0, 1, 2)
    for color_idx in range(len(MAP_COLORS)):
        
        # VISUAL: Show we are considering this color
        assignments[region_name] = color_idx
        draw_network(assignments, current_region=region_name)
        time.sleep(DELAY)

        # 3. Check Constraints
        if is_safe(region_name, color_idx, assignments):
            
            # 4. Recurse (Move to next region)
            if solve_coloring(idx + 1, assignments):
                return True
        
        # VISUAL: If we get here, the path failed. 
        # We are about to backtrack (remove the color).
        # Pause briefly to let the user see the "bad" state before erasing.
        time.sleep(DELAY/2)

    # 5. Backtrack: Remove color assignment and return False
    # VISUAL: Erase the color (reset to Grey)
    del assignments[region_name]
    draw_network(assignments, current_region=region_name)
    time.sleep(DELAY)
    
    return False

def main():
    running = True
    solved = False
    
    draw_network({}) # Draw initial empty map

    while running:
        for event in pygame.event.get():
            if event.type == pygame.QUIT:
                running = False
            
            if event.type == pygame.KEYDOWN:
                if event.key == pygame.K_SPACE and not solved:
                    assignments = {}
                    if solve_coloring(0, assignments):
                        print("Solution Found!")
                    else:
                        print("No Solution Possible.")
                    solved = True

    pygame.quit()

if __name__ == "__main__":
    main()