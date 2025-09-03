clf;
colormap([linspace(0.2, 0.3, 64)', linspace(0.25, 0.35, 64)', linspace(0.4, 0.5, 64)']); % Blue-gray gradient

[X, Y] = meshgrid(linspace(-3, 3, 100), linspace(-3, 3, 100));
Z = cos(X) .* sin(Y) + exp(-X.^2 - Y.^2); % Smooth wave-like function

surf(X, Y, Z); % 3D surface plot
shading interp; % Smooth shading
axis off; % Hide axis for a clean background
set(gca, 'Color', [0.1, 0.1, 0.1]); % Dark theme

% Adjust lighting for a sleek effect
light;
lighting phong;
