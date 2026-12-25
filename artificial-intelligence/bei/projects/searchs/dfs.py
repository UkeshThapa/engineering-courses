import pygame
from collections import deque

# --- CONFIGURATION ---
WIDTH, HEIGHT = 800, 600
NODE_RADIUS = 25
FPS = 1  # Slow speed to see the "Dive"

# --- COLORS ---
WHITE = (255, 255, 255)
BLACK = (0, 0, 0)
GREY = (200, 200, 200)      # Unvisited
BLUE = (100, 149, 237)      # Visited (Done)
PURPLE = (147, 112, 219)    # In Stack (Waiting)
RED = (255, 69, 0)          # Current Head
GREEN = (50, 205, 50)       # Path

# --- GRAPH DATA (Same map as before) ---
positions = {
    'A': (400, 50),   # Root
    'B': (250, 150),
    'C': (550, 150),
    'D': (150, 300),
    'E': (350, 300),
    'F': (500, 300),
    'G': (650, 300),
    'H': (250, 450),  # Deep node
    'I': (550, 450)
}

adj_list = {
    'A': ['C', 'B'], # Order flipped so it visits 'B' (Left) first in Stack
    'B': ['E', 'D'],
    'C': ['G', 'F'],
    'D': ['H'],
    'E': ['H'],
    'F': ['I'],
    'G': ['I'],
    'H': [],
    'I': []
}

# --- SETUP ---
pygame.init()
screen = pygame.display.set_mode((WIDTH, HEIGHT))
pygame.display.set_caption("DFS Visualization (Stack)")
font = pygame.font.SysFont('Arial', 24, bold=True)
clock = pygame.time.Clock()

def draw_network(visited, stack, path, current_node):
    screen.fill(WHITE)
    
    # Draw Lines
    for node, neighbors in adj_list.items():
        for neighbor in neighbors:
            pygame.draw.line(screen, BLACK, positions[node], positions[neighbor], 2)

    # Draw Nodes
    for node, pos in positions.items():
        color = GREY
        if node in path:
            color = GREEN
        elif node == current_node:
            color = RED
        elif node in visited:
            color = BLUE
        elif node in stack:
            color = PURPLE
            
        pygame.draw.circle(screen, color, pos, NODE_RADIUS)
        pygame.draw.circle(screen, BLACK, pos, NODE_RADIUS, 2)
        text = font.render(node, True, BLACK)
        screen.blit(text, text.get_rect(center=pos))

def main():
    start_node = 'A'
    goal_node = 'I'
    
    # DFS DATA STRUCTURES
    stack = [start_node]      # The Stack (LIFO)
    visited = set()           # To prevent loops
    came_from = {start_node: None} # For path reconstruction
    
    finished = False
    current_node = None
    final_path = []

    running = True
    while running:
        if not finished:
            clock.tick(FPS)
        else:
            clock.tick(30)

        for event in pygame.event.get():
            if event.type == pygame.QUIT:
                running = False

        if not finished and stack:
            # --- THE DFS MAGIC ---
            # Pop from the END of the list (Last In, First Out)
            current_node = stack.pop()
            
            if current_node not in visited:
                visited.add(current_node)
                
                # Check Goal
                if current_node == goal_node:
                    finished = True
                    # Reconstruct Path
                    curr = goal_node
                    while curr:
                        final_path.append(curr)
                        curr = came_from[curr]
                    # Note: This path might be non-optimal in DFS!
                
                # Add Neighbors to Stack
                # We do this normally; because it's a stack, the LAST one added
                # is the FIRST one visited next.
                for neighbor in adj_list[current_node]:
                    if neighbor not in visited:
                        came_from[neighbor] = current_node
                        stack.append(neighbor) 
        
        elif not stack and not finished:
            finished = True

        draw_network(visited, stack, final_path, current_node)
        
        # UI Text
        status = f"Current: {current_node} | Stack: {stack}"
        if finished: status = "Goal Found!"
        screen.blit(font.render(status, True, BLACK), (20, HEIGHT - 40))
        
        pygame.display.flip()

    pygame.quit()

if __name__ == "__main__":
    main()