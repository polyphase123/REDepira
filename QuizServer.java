import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpHandler;
import com.sun.net.httpserver.HttpServer;
import java.io.File;
import java.io.FileInputStream;
import java.io.IOException;
import java.io.OutputStream;
import java.net.InetSocketAddress;

/**
 * A zero-dependency HTTP server to host the EPIRA MCQ Quiz locally on port 8080.
 * To run:
 *   javac QuizServer.java
 *   java QuizServer
 */
public class QuizServer {
    public static void main(String[] args) {
        int port = 8080;
        try {
            HttpServer server = HttpServer.create(new InetSocketAddress(port), 0);
            server.createContext("/", new StaticFileHandler());
            server.setExecutor(null); // default executor
            
            System.out.println("=================================================");
            System.out.println("⚡ EPIRA Master Quiz Server is running!");
            System.out.println("👉 Open your browser at: http://localhost:" + port);
            System.out.println("=================================================");
            System.out.println("Press Ctrl+C to terminate the server.");
            
            server.start();
        } catch (IOException e) {
            System.err.println("Error starting server: " + e.getMessage());
            System.err.println("Make sure port " + port + " is not already in use.");
        }
    }

    static class StaticFileHandler implements HttpHandler {
        @Override
        public void handle(HttpExchange exchange) throws IOException {
            String path = exchange.getRequestURI().getPath();
            
            // Default path to index.html
            if (path.equals("/")) {
                path = "/index.html";
            }
            
            // Prevent directory traversal attacks
            if (path.contains("..")) {
                sendError(exchange, 403, "403 Forbidden");
                return;
            }

            // Convert web path to local file path
            String localPath = "." + path;
            File file = new File(localPath);

            if (!file.exists() || file.isDirectory()) {
                sendError(exchange, 404, "404 Not Found: " + path);
                return;
            }

            // Detect MIME Type
            String contentType = getMimeType(localPath);
            exchange.getResponseHeaders().set("Content-Type", contentType);
            
            // Allow cross-origin requests for flexibility
            exchange.getResponseHeaders().set("Access-Control-Allow-Origin", "*");
            
            // Send Response Headers
            exchange.sendResponseHeaders(200, file.length());

            // Write File Content to response stream
            try (OutputStream os = exchange.getResponseBody();
                 FileInputStream fis = new FileInputStream(file)) {
                byte[] buffer = new byte[4096];
                int bytesRead;
                while ((bytesRead = fis.read(buffer)) != -1) {
                    os.write(buffer, 0, bytesRead);
                }
            }
        }

        private String getMimeType(String path) {
            if (path.endsWith(".html") || path.endsWith(".htm")) {
                return "text/html; charset=utf-8";
            } else if (path.endsWith(".css")) {
                return "text/css; charset=utf-8";
            } else if (path.endsWith(".js")) {
                return "application/javascript; charset=utf-8";
            } else if (path.endsWith(".png")) {
                return "image/png";
            } else if (path.endsWith(".jpg") || path.endsWith(".jpeg")) {
                return "image/jpeg";
            } else if (path.endsWith(".svg")) {
                return "image/svg+xml";
            } else if (path.endsWith(".json")) {
                return "application/json; charset=utf-8";
            }
            return "application/octet-stream";
        }

        private void sendError(HttpExchange exchange, int statusCode, String message) throws IOException {
            byte[] responseBytes = message.getBytes();
            exchange.sendResponseHeaders(statusCode, responseBytes.length);
            try (OutputStream os = exchange.getResponseBody()) {
                os.write(responseBytes);
            }
        }
    }
}
