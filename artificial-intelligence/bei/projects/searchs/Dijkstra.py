import pygame
import math
from collections import deque

# --- CONFIGURATION ---
WIDTH, HEIGHT = 800, 600
NODE_RADIUS = 25
FPS = 1  # VERY SLOW so students can watch the steps (1 step per second)

# --- COLORS ---
WHITE = (255, 255, 255)
BLACK = (0, 0, 0)
GREY = (200, 200, 200)      # Unvisited Node
BLUE = (100, 149, 237)      # Visited (Done)
ORANGE = (255, 165, 0)      # In Queue (Frontier)
GREEN = (50, 205, 50)       # Final Path
RED = (255, 69, 0)          # Current Node being processed

# --- GRAPH DATA (The Map) ---
# 1. Positions of the nodes on screen (x, y)
positions = {
    'A': (400, 50),
    'B': (250, 150),
    'C': (550, 150),
    'D': (150, 300),
    'E': (350, 300),
    'F': (500, 300),
    'G': (650, 300),
    'H': (250, 450),
    'I': (550, 450)
}

# 2. Who is connected to who? (Adjacency List)
adj_list = {
    'A': ['B', 'C'],
    'B': ['A', 'D', 'E'],
    'C': ['A', 'F', 'G'],
    'D': ['B', 'H'],
    'E': ['B', 'H'],
    'F': ['C', 'I'],
    'G': ['C', 'I'],
    'H': ['D', 'E'],   # Target is near here
    'I': ['F', 'G']
}

# --- SETUP ---
pygame.init()
screen = pygame.display.set_mode((WIDTH, HEIGHT))
pygame.display.set_caption("BFS Network Visualizer")
font = pygame.font.SysFont('Arial', 24, bold=True)
clock = pygame.time.Clock()

def draw_network(visited, queue, path, current_node):
    screen.fill(WHITE)

    # 1. Draw Lines (Edges) first so they are behind nodes
    for node, neighbors in adj_list.items():
        for neighbor in neighbors:
            start_pos = positions[node]
            end_pos = positions[neighbor]
            # Draw line with thickness 2
            pygame.draw.line(screen, BLACK, start_pos, end_pos, 2)

    # 2. Draw Nodes
    for node, pos in positions.items():
        color = GREY # Default
        
        # Determine Color based on state
        if node in path:
            color = GREEN
        elif node == current_node:
            color = RED
        elif node in visited:
            color = BLUE
        elif node in queue:
            color = ORANGE
            
        # Draw Circle
        pygame.draw.circle(screen, color, pos, NODE_RADIUS)
        pygame.draw.circle(screen, BLACK, pos, NODE_RADIUS, 2) # Border
        
        # Draw Label (A, B, C...)
        text = font.render(node, True, BLACK)
        text_rect = text.get_rect(center=pos)
        screen.blit(text, text_rect)

def reconstruct_path(came_from, start, goal):
    current = goal
    path = []
    while current:
        path.append(current)
        current = came_from[current]
        if current == start:
            path.append(start)
            break
    return path

def main():
    start_node = 'A'
    goal_node = 'I'
    
    # BFS Variables
    queue = deque([start_node])
    visited_set = {start_node}
    came_from = {start_node: None}
    
    final_path = []
    finished = False
    current_node = None

    running = True
    while running:
        # A. Animation Speed
        # Only tick if we haven't finished, otherwise run fast to keep window open
        if not finished:
            clock.tick(FPS) 
        else:
            clock.tick(30)

        # B. Event Handling
        for event in pygame.event.get():
            if event.type == pygame.QUIT:
                running = False

        # C. Algorithm Logic
        if not finished and queue:
            current_node = queue.popleft()
            
            # Check Goal
            if current_node == goal_node:
                finished = True
                final_path = reconstruct_path(came_from, start_node, goal_node)
                current_node = None # Clear "active" selection
            else:
                # Add Neighbors
                for neighbor in adj_list[current_node]:
                    if neighbor not in visited_set:
                        visited_set.add(neighbor)
                        came_from[neighbor] = current_node
                        queue.append(neighbor)
        
        elif not queue and not finished:
            finished = True # Queue empty, no path found

        # D. Draw Everything
        # We convert queue to a list just to check if items are in it for coloring
        draw_network(visited_set, list(queue), final_path, current_node)
        
        # Draw status text
        if finished:
            status = f"Path Found: {' -> '.join(final_path[::-1])}"
        else:
            status = f"Visiting: {current_node} | Queue: {list(queue)}"
            
        status_surf = font.render(status, True, BLACK)
        screen.blit(status_surf, (20, HEIGHT - 40))

        pygame.display.flip()

    pygame.quit()

if __name__ == "__main__":
    main()