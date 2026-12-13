import type { EntryTranslationMap } from '../types'

export const entriesEn: EntryTranslationMap = {
  'url-session': {
    quote:
      'What’s the class for making network requests? Something like AFNetworking?',
    summary:
      'The Foundation-provided entry point for HTTP, WebSocket, download, and upload requests on iOS. No third-party library is required.',
    detail: [
      '`URLSession` does not make requests by itself. It manages a group of tasks, including `dataTask` for receiving `Data`, `downloadTask` for saving data to disk, `uploadTask`, and `webSocketTask`. `URLSession.shared` is sufficient for everyday use. Create your own session when you need custom caching, timeouts, or delegate behavior.',
      'Starting with iOS 15, the async/await API includes `data(for:)`, which returns `(Data, URLResponse)`. It is substantially simpler than using a completion handler and supports cancellation through `Task`.',
    ],
    aliases: ['NSURLSession'],
    states: {
      shared: 'A global singleton that uses the default configuration and is sufficient for most scenarios.',
      'default / ephemeral': '`default` stores caches and credentials. `ephemeral` stores nothing on disk and is suitable for privacy-focused sessions.',
      background: 'The system continues transfers after the app is suspended and wakes the app when they complete to deliver the callback.',
    },
    apiTerms: {
      入口: 'Entry point',
      配置: 'Configuration',
      回调: 'Callback',
    },
    prompt:
      'Use the async/await version of `URLSession` to make a GET request, then decode the returned `Data` into a model with `JSONDecoder`. Do not introduce Alamofire.',
    pitfalls: [
      'You must cast the `URLResponse` returned by `data(for:)` to `HTTPURLResponse` to inspect its `statusCode`.',
      'Call `invalidate` when you finish using a custom session. Otherwise, its delegate remains strongly referenced.',
    ],
    confusable: {
      'url-request': '`URLSession` is the session and manager. `URLRequest` describes one particular request.',
    },
  },
  'url-request': {
    quote: 'How do I add a header and a timeout to a request?',
    summary:
      'A value type that describes one request, including its URL, method, headers, body, timeout, and caching policy.',
    detail: [
      '`URLRequest` is a struct. Modify it and then pass it to the session for transmission. Its relationship with `URLSession` is one request versus the manager for a group of requests.',
      'GET parameters usually go in the URL’s query. POST and PUT parameters go in `httpBody`, and you should set `Content-Type` accordingly.',
    ],
    aliases: ['NSURLRequest'],
    apiTerms: {
      创建: 'Creation',
      方法: 'Method',
      头: 'Header',
      超时: 'Timeout',
      缓存: 'Cache',
    },
    prompt:
      'Construct a `URLRequest` that uses POST, has a JSON body, and includes `Content-Type: application/json` and `Authorization` headers.',
    pitfalls: [
      'If you set `httpBody` without setting `Content-Type`, the server might not parse the body.',
      '`URLRequest` is a value type. Modifying it inside a closure does not change the copy outside the closure.',
    ],
  },
  'http-method': {
    quote:
      'Does this endpoint submit or update something? Should I use POST or PUT?',
    summary:
      'Describes what the request does to a resource: read with GET, create with POST, replace it entirely with PUT, update it partially with PATCH, or delete it with DELETE.',
    detail: [
      'GET is safe and idempotent, so it can be cached and prefetched. POST is not idempotent, so retries require care because they can create duplicate orders.',
      'iOS does not validate whether a method name is correct. If you use the wrong string, the server still receives it. The actual constraint comes from the backend API documentation.',
    ],
    aliases: ['GET / POST / PUT / PATCH / DELETE', 'HTTP verbs'],
    states: {
      GET: 'Parameters go in the query. The request can be cached and does not change server state.',
      POST: 'Parameters go in the body. The request is not idempotent, so retries can create duplicate data.',
      PUT: 'Idempotent. Replaces the entire resource.',
      PATCH: 'Updates only specified fields. Semantically, it is not necessarily idempotent.',
      DELETE: 'Idempotent. Repeated deletion commonly returns 404 or 204.',
    },
    apiTerms: {
      赋值: 'Assignment',
    },
    prompt:
      'Use PATCH instead of PUT for the “update nickname” endpoint, and send only the fields that need to change.',
    pitfalls: [
      'Most servers ignore a body on GET requests. Put the parameters in the query instead.',
      'Before retrying POST, confirm whether the endpoint is idempotent. Otherwise, use an idempotency key.',
    ],
  },
  'status-code': {
    quote:
      'The response is 200, but the data is wrong. Did I forget to check the status code?',
    summary:
      'The server’s result for a request: 2xx indicates success, 3xx indicates caching or redirection, 4xx indicates a client problem, and 5xx indicates a server problem.',
    detail: [
      '`URLSession` does not throw an error for 4xx or 5xx responses. It reports `URLError` only for network-layer failures such as loss of connectivity or a timeout. You must check the status code yourself. Otherwise, you might parse an error page as valid data.',
      '304 Not Modified indicates a cache hit, not an error. A 401 response should trigger token refresh. For 429, read `Retry-After` and apply backoff.',
    ],
    aliases: ['200 / 304 / 401 / 429 / 500', 'HTTP response codes'],
    states: {
      '304': 'Use the cached response. The body is empty.',
      '429': 'Read the `Retry-After` header before retrying with backoff.',
      '200 / 201 / 204': '204 has no body, so do not try to decode JSON.',
      '401 / 403': 'A 401 response triggers token refresh. A 403 response indicates insufficient permission.',
      '500 / 502 / 503': 'These responses can be retried, but use backoff.',
    },
    apiTerms: {
      读取: 'Read',
    },
    prompt:
      'Check `statusCode` as soon as the response arrives. Decode only a 200 response, trigger token refresh and replay the request once for 401, and throw a domain error for all other status codes.',
    pitfalls: [
      'Checking only whether an error exists and ignoring the status code is one of the most common networking-layer bugs.',
      '204 and 304 responses have no body. Decoding them directly can cause a failure.',
    ],
  },
  'request-header': {
    quote: 'Where should I put the token? What should I use for Content-Type?',
    summary:
      'Metadata for a request, including content type, authentication, language, client version, and caching directives.',
    detail: [
      'Common headers include `Content-Type`, which describes the body format, `Authorization`, which identifies the caller, `Accept`, which specifies the desired response format, `Accept-Language`, which specifies the language, and `User-Agent`, which identifies the client.',
      'Headers are part of an agreement with the server. They have no effect if the server does not read them. Confirm header changes with the backend team instead of inventing field names.',
    ],
    aliases: ['HTTP header'],
    apiTerms: {
      设置: 'Set',
    },
    prompt:
      'Set `Content-Type: application/json`, `Accept: application/json`, and `Accept-Language` to the system’s current language in the request headers.',
    pitfalls: [
      'Header names are case-insensitive, but a misspelling is equivalent to omitting the header.',
      'Do not hard-code tokens in source code. Store them in Keychain.',
    ],
  },
  'query-parameters': {
    quote:
      'How do I add parameters to a GET URL? Will Chinese characters become garbled?',
    summary:
      'Key-value pairs appended after `?` in a URL. Construct them with `URLComponents` instead of concatenating strings manually.',
    detail: [
      'Manual string concatenation breaks when values contain Chinese characters, `&`, or `=`. Use `URLComponents` and `URLQueryItem` so the system performs the encoding.',
      'Array parameters follow one of two conventions, repeated keys or comma-separated values. Confirm the convention with the backend team before choosing one.',
    ],
    aliases: ['URL parameters', 'query string', 'GET parameters'],
    apiTerms: {
      构造: 'Construction',
      编码: 'Encoding',
    },
    prompt:
      'Use `URLComponents` to construct GET parameters instead of concatenating strings manually, and ensure that Chinese characters are percent-encoded correctly.',
    pitfalls: [
      'When constructing a URL manually, forgetting to percent-encode values breaks Chinese characters and spaces.',
      'Putting a token in the query exposes it in logs and browser history. Do not do this.',
    ],
  },
  timeout: {
    quote:
      'When a request gets stuck and never returns, the user is left watching an endless spinner.',
    summary:
      'Abandon a request that has not completed within the configured time to prevent the interface from waiting indefinitely.',
    detail: [
      'There are two timeouts. `timeoutIntervalForRequest` is the maximum interval between data packets, while `timeoutIntervalForResource` is the total time allowed for the entire resource transfer. The default for the former is 60 seconds.',
      'A timeout that is too short on an unreliable network causes excessive failures. One that is too long makes users think the app has stalled. A common approach is 10–20 seconds for ordinary API calls, with separate limits for uploads and downloads, plus a retryable error state.',
    ],
    aliases: ['timeoutInterval'],
    apiTerms: {
      单请求: 'Request-level',
      会话级: 'Session-level',
    },
    prompt:
      'Set the list endpoint timeout to 15 seconds. When it times out, show “The network is slow. Tap to retry” instead of displaying an endless spinner.',
    pitfalls: [
      'Setting only the request timeout and not the resource timeout can leave large transfers running for a long time.',
      'Failing to stop the UI loading state after a timeout is the most common source of an apparent hang.',
    ],
  },
  'cancel-request': {
    quote:
      'The user has left the page, but the request is still running and wasting network traffic.',
    summary:
      'Cancel an in-flight request when a page is destroyed or the user cancels it. Use task cancellation with async/await and `task.cancel()` with closure-based APIs.',
    detail: [
      'A `URLSessionTask` continues to run after the page is gone if it is still retained. With async/await, wrap the request in a `Task` and call `task.cancel()` when the view disappears. `URLSession` then actually closes the connection.',
      'Cancellation throws `CancellationError`. Do not present it to the user as a network error.',
    ],
    aliases: ['task.cancel'],
    apiTerms: {
      async: 'Async/await',
      闭包: 'Closure-based API',
    },
    prompt:
      'Cancel in-flight requests when the view disappears. Do not show an error for the resulting `CancellationError`.',
    pitfalls: [
      'Treating cancellation as a failure causes users to see an unexpected error message.',
      'Cancelling only when the page is destroyed is insufficient. High-frequency requests such as searches should also cancel the previous request when a new one starts.',
    ],
  },
  codable: {
    quote:
      'The backend uses snake_case JSON fields, while my model uses camelCase. How do I map them?',
    summary:
      'A combination of protocols that lets Swift types convert directly to and from JSON or property lists: `Encodable` and `Decodable`.',
    detail: [
      'When all properties conform to `Codable`, the compiler synthesizes the implementation automatically. If field names do not match, define `CodingKeys`, or use the decoder’s `keyDecodingStrategy` to apply a consistent conversion.',
      'Do not fall back to `[String: Any]` just to save a few lines. You lose type information, and errors surface only at runtime.',
    ],
    aliases: ['Encodable', 'Decodable', 'serialization'],
    apiTerms: {
      协议: 'Protocol',
      字段映射: 'Field mapping',
      解码: 'Decoding',
    },
    prompt:
      'Define the response model with `Codable` and match the field names used by the backend. Do not use `[String: Any]` or manual `JSONSerialization`.',
    pitfalls: [
      'A non-`Codable` type in the model, such as `Date` without a configured strategy or `UIImage`, can cause compilation errors or decoding failures.',
      'Use an optional property when a backend field can be `null`.',
    ],
  },
  'json-encoding-decoding': {
    quote:
      'Date parsing keeps failing. Is the server sending a timestamp or a string?',
    summary:
      'Two types that convert between `Data` and `Codable` values. Configure date and key strategies on these types.',
    detail: [
      '`JSONSerialization` is the legacy API and returns `Any`. Use `JSONEncoder` and `JSONDecoder` for new code.',
      'When decoding fails, the error includes a `codingPath` that identifies the field and nesting level where the problem occurred. Always print it while debugging.',
    ],
    aliases: ['JSON serialization', 'JSONSerialization'],
    apiTerms: {
      解码: 'Decoding',
      编码: 'Encoding',
    },
    prompt:
      'Decode with `JSONDecoder` and use the `.iso8601` date strategy. When decoding fails, print `error.localizedDescription` and `codingPath`.',
    pitfalls: [
      'If you do not catch decoding failures, production users may see a blank screen.',
      'Casting the `Any` returned by `JSONSerialization` causes type errors to surface only at runtime.',
    ],
  },
  'json-decoder-strategy': {
    quote:
      'The backend uses snake_case, my code uses camelCase, and there is a date format too. Do I have to map everything manually?',
    summary:
      'Configure the decoder to handle naming conventions and date formats automatically, reducing the need for handwritten `CodingKeys`.',
    detail: [
      'Common values for `keyDecodingStrategy` include `.convertFromSnakeCase`. Date strategies include `.iso8601`, `.secondsSince1970`, `.millisecondsSince1970`, and a custom formatter.',
      'Be aware that `.convertFromSnakeCase` has edge cases with consecutive underscores and all-uppercase abbreviations such as `userID` and `user_id`. Define `CodingKeys` for exceptional fields.',
    ],
    aliases: [
      'keyDecodingStrategy',
      'dateDecodingStrategy',
      'snake_case to camelCase',
    ],
    states: {
      keyDecodingStrategy: '.useDefaultKeys / .convertFromSnakeCase / custom',
      dateDecodingStrategy: '.iso8601 / .secondsSince1970 / .millisecondsSince1970',
      dataDecodingStrategy: 'Base64 / custom',
    },
    apiTerms: {
      配置: 'Configuration',
    },
    prompt:
      'Set `keyDecodingStrategy = .convertFromSnakeCase` and `dateDecodingStrategy = .iso8601` on the decoder. Define `CodingKeys` separately for abbreviated fields such as `userID`.',
    pitfalls: [
      'Applying `.convertFromSnakeCase` globally while also defining `CodingKeys` for individual fields can make the two mappings conflict.',
      'When the date format does not match the server’s format, the error often says only that decoding failed rather than identifying a date-format mismatch.',
    ],
  },
  'rest-api': {
    quote:
      'The backend says, “I’ll give you an API.” What does that usually look like?',
    summary:
      'An API style that uses URLs to identify resources, HTTP methods to represent actions, and status codes to represent results.',
    detail: [
      'From an iOS perspective, REST mainly consists of three parts: resource paths, verbs, and status codes. Pagination, filtering, and sorting usually use query parameters.',
      'Field naming, error-body formats, and pagination conventions are the areas most likely to diverge. Document all three with the backend.',
    ],
    aliases: ['RESTful'],
    apiTerms: {
      调用: 'Invocation',
    },
    prompt:
      'Follow REST conventions when making requests. Use `GET /users/{id}` to read, `POST /users` to create, and status code 201 to indicate successful creation.',
    pitfalls: [
      'Without an agreed error-body format, the client does not know where to read the `message` field.',
      'Putting business errors in a 200 response body removes the meaning from the status code.',
    ],
  },
  graphql: {
    quote:
      'We need a dozen fields at once, but REST would require several requests.',
    aliases: ['GraphQL query'],
    summary:
      'A query language in which the client declares the fields it needs and the server returns only those fields, using a single endpoint for all reads.',
    detail: [
      'The benefits are fewer round trips and selectable fields. The tradeoffs are more difficult caching because requests are typically POST requests, and the need for a client library such as Apollo, which is commonly used on iOS.',
      'For iOS, it is simply another request format. It still uses URLSession, but the body contains a query string and the response structure is determined by the query.',
    ],
    apiTerms: {
      传输: 'Transport',
    },
    prompt:
      "Use a single GraphQL query to retrieve the user's information and activity feed. Do not split the request into multiple REST requests.",
    pitfalls: [
      'GraphQL errors are often returned in a 200 response, so check the `errors` field.',
      'If you omit fields from the query, the UI will be missing data. Do not expect the server to supply default fields.',
    ],
    confusable: {
      'rest-api': 'REST uses multiple endpoints that each return a fixed structure. GraphQL uses one endpoint that returns the structure requested by the query.',
    },
  },
  websocket: {
    quote: 'Chat needs real-time updates. Do not poll.',
    summary:
      'A bidirectional long-lived connection between the client and server, allowing either side to send data immediately. URLSessionWebSocketTask is the system implementation.',
    detail: [
      'The handshake uses HTTP Upgrade, followed by full-duplex frames. WebSockets are suitable for chat, collaboration, and market data, but not for scenarios that only require an occasional request.',
      'You must implement reconnecting after disconnection, heartbeat keep-alives, and message deduplication yourself. The system manages the connection itself.',
    ],
    aliases: ['socket'],
    apiTerms: {
      创建: 'Create',
      发送: 'Send',
      接收: 'Receive',
    },
    prompt:
      'Use URLSessionWebSocketTask for real-time messaging. Reconnect automatically with exponential backoff, and deduplicate messages before displaying them.',
    pitfalls: [
      'Without heartbeats and reconnection, the connection will usually be closed by the time the app returns from the background.',
      'Do not treat WebSockets as reliable delivery. They do not guarantee delivery, so implement acknowledgments and deduplication yourself.',
    ],
    confusable: {
      polling: 'WebSocket allows the server to send data proactively. Polling has the client ask for data at regular intervals.',
    },
  },
  'server-sent-events': {
    quote:
      'If the server only needs to send data to the client, do we really need WebSockets?',
    summary:
      'A continuous HTTP stream for one-way server-to-client updates. It is simpler than WebSockets and is suitable for AI streaming output and stock quotes.',
    detail: [
      'It is essentially an HTTP response that remains open, with `Content-Type: text/event-stream`. Each event contains a line of data.',
      'On iOS, use `URLSession.bytes(for:)` to obtain AsyncBytes and read the stream line by line. No additional library is required.',
    ],
    aliases: ['SSE', 'text/event-stream'],
    apiTerms: {
      读取: 'Read',
    },
    prompt:
      'Use URLSession.bytes(for:) to read text/event-stream, parse each `data:` event line by line, and concatenate the complete text when the stream ends.',
    pitfalls: [
      'A proxy or gateway might buffer the response and deliver several events at once. Disable buffering on the server.',
      'Without heartbeats, an intermediary device might terminate the connection. Handle interrupted streams.',
    ],
    confusable: {
      websocket: 'SSE is unidirectional, uses ordinary HTTP, and provides built-in reconnection. WebSockets are bidirectional and require dedicated server support.',
    },
  },
  polling: {
    quote: 'Checking for new messages every few seconds seems wasteful, right?',
    aliases: ['Scheduled requests', 'Short polling', 'Long polling'],
    summary:
      'A client periodically asks the server whether anything has changed. Short polling uses a fixed interval, while long polling keeps a request open until data is available or the request times out.',
    detail: [
      'Polling is simple to implement and requires no backend changes. The tradeoffs are many empty requests, wasted battery and network traffic, and poor real-time responsiveness.',
      'Use WebSockets, SSE, or push notifications when available. If polling is necessary, use exponential backoff and pause it when the page is not visible.',
    ],
    apiTerms: {
      实现: 'Implement',
    },
    prompt:
      'Use 15-second polling for this status page. Pause polling when the page is not visible, and back off to 60 seconds after failures. Replace polling when push support becomes available.',
    pitfalls: [
      'Continuing to poll while the page is not visible wastes battery.',
      'A fixed polling interval that does not increase after failures can overwhelm the server on an unreliable network.',
    ],
  },
  grpc: {
    quote: 'The backend says the API uses gRPC. How do I call it from iOS?',
    summary:
      'A strongly typed RPC framework based on HTTP/2 and Protocol Buffers. Clients call services through code generated from `.proto` files.',
    detail: [
      'The benefits include a schema, code generation, and bidirectional streaming. Debugging is less straightforward than with JSON, so you need tools that can inspect the messages.',
      'On iOS, use grpc-swift with SwiftProtobuf. It is outside the URLSession model, so configure proxies, timeouts, and interceptors according to gRPC requirements.',
    ],
    aliases: ['protobuf', 'grpc-swift'],
    apiTerms: {
      客户端: 'Client',
    },
    prompt:
      'Use grpc-swift to call the backend gRPC service. Add the proto files to the project and generate the client code. Do not write a JSON parser by hand.',
    pitfalls: [
      'If you forget to regenerate the code after changing a proto file, fields can become misaligned without an obvious error.',
      'gRPC uses HTTP/2. Incorrect gateway or proxy configuration can prevent the connection from being established.',
    ],
  },
  'multipart-upload': {
    quote:
      'Video uploads keep failing, and they cannot resume from where they left off.',
    summary:
      'Upload a large file in multiple parts so that a failed part can be retried independently. `multipart/form-data` is the encoding format for form uploads.',
    detail: [
      'The term “multipart” commonly refers to two approaches. One is a single request containing multiple parts encoded as multipart/form-data. The other is chunked large-file upload, where each chunk uses a separate request and a merge endpoint. Only the latter supports resumable uploads.',
      'On iOS, use an upload task with `fromFile:`. Do not load the entire file into memory.',
    ],
    aliases: ['multipart/form-data'],
    apiTerms: {
      表单上传: 'Form upload',
      文件上传: 'File upload',
    },
    prompt:
      'Upload the video in 5 MB chunks with a concurrency limit of three, retrying only failed chunks. Do not load the entire file into memory.',
    pitfalls: [
      'If the boundary values do not match, the server will fail to parse the request.',
      "Loading a large file into a Data value before uploading it can exhaust the app's memory.",
    ],
  },
  'download-task': {
    quote:
      'The app was terminated halfway through the download. It needs to resume when I come back.',
    summary:
      'Use a URLSessionTask that writes the response directly to disk and supports resuming after cancellation with resumeData.',
    detail: [
      "A downloadTask does not keep the data in memory. When it finishes, it provides a temporary file URL that you must move into the app's sandbox yourself.",
      'To resume a download after the app is terminated, you must use a session configured for background transfers. Otherwise, the task is lost when the process exits.',
    ],
    aliases: ['downloadTask'],
    apiTerms: {
      创建: 'Create',
      续传: 'Resume',
      进度: 'Progress',
    },
    prompt:
      'Use downloadTask to download a file and display progress. Save resumeData when the task is canceled, then resume the download when the user returns to the page.',
    pitfalls: [
      'If you do not move the temporary file after the download completes, the system can remove it at any time.',
      'Using the default session for background resumption does not work. The download stops when the app is suspended.',
    ],
  },
  pagination: {
    quote: 'The list has 10,000 items. Should we fetch them all at once?',
    summary:
      'Fetch list data in batches using page-based pagination with page and limit parameters or cursor-based pagination, together with a Load More interaction.',
    detail: [
      "Page-based pagination is simple to implement, but insertions and deletions can cause duplicates or missing items. Cursor-based pagination, which uses the previous page's last item as the cursor, is more reliable and works well for feeds.",
      'The UI needs three things: a loading skeleton, retry behavior after a failure, and an end-of-content indicator.',
    ],
    aliases: ['page / pageSize'],
    states: {
      'page / limit': '?page=2&limit=20. Simple to implement, but can become misaligned when the data changes.',
      cursor: '?after=<id>. Stable and avoids duplicates. The preferred choice for feeds.',
      offset: '?offset=40. Equivalent to page-based pagination, with poor performance on deep pages.',
    },
    apiTerms: {
      参数: 'Parameters',
    },
    prompt:
      'Use cursor-based pagination for the list with an after cursor and a limit of 20. Automatically load the next page when the user reaches the bottom, and display Retry at the bottom after a failure.',
    pitfalls: [
      'Without an end-of-content state, users can keep scrolling while the loading indicator spins indefinitely.',
      'If you discard already loaded data after a failure, the user sees an empty list.',
    ],
    confusable: {
      'cursor-pagination': "Cursor-based pagination is a type of pagination that uses the last item's identifier from the previous page as the cursor to avoid duplicates and missing items.",
    },
  },
  'cursor-pagination': {
    quote: 'As I scroll, I sometimes see duplicate posts or miss one entirely.',
    summary:
      'Use a stable identifier from the last record on the previous page as the cursor for the next request. Insertions and deletions will not cause duplicates or missing items.',
    detail: [
      'The misalignment in page-based pagination comes from the offset. When an item is inserted in the middle, every subsequent item shifts. A cursor identifies a specific item, so this problem does not occur.',
      'The tradeoff is that users cannot jump to an arbitrary page, which makes cursor-based pagination suitable for feeds and less suitable for numbered lists.',
    ],
    aliases: ['keyset pagination', 'after / before'],
    apiTerms: {
      参数: 'Parameters',
    },
    prompt:
      "Use cursor-based pagination for the feed. Include after=<the last item's ID from the previous page> in each request, and return nextCursor and hasMore in the response.",
    pitfalls: [
      'The cursor field must be stable and ordered. If you use a timestamp as the cursor, ensure that it is unique.',
      'The client must be able to determine that it has reached the end when the response does not include nextCursor.',
    ],
  },
  'cache-control': {
    quote:
      'The image is downloaded again every time, which uses too much data.',
    summary:
      'Use response headers to determine how long a resource can be cached with max-age, no-cache, no-store, and private, together with URLCache for local caching.',
    detail: [
      'When the server allows caching with Cache-Control: max-age=3600, URLCache reuses the response according to that policy. When the server specifies no-store, do not write the response to disk.',
      'Use URLRequest.CachePolicy on the request as a fallback. With .returnCacheDataElseLoad, the app can display cached data while offline.',
    ],
    aliases: ['URLCache', 'no-store / max-age'],
    states: {
      'max-age': 'Use the cached response directly for the specified duration without sending a request.',
      'no-cache': 'Contact the server every time, typically with ETag. Use the cached response only when the server returns 304.',
      'no-store': 'Do not cache the response at all. Use this for sensitive data.',
    },
    apiTerms: {
      请求策略: 'Request Policy',
      缓存实例: 'Cache Instance',
    },
    prompt:
      'Use .returnCacheDataElseLoad for image requests and configure a 50 MB disk cache. Do not cache API data.',
    pitfalls: [
      'If all requests share the default URLCache, API responses can be cached and cause data to appear stale.',
      'Without a disk-cache limit, long-running use can consume all available storage.',
    ],
  },
  etag: {
    quote:
      'The data has not changed, but the complete JSON payload is transferred every time.',
    summary:
      'The server assigns a version identifier to the resource. The client sends If-None-Match to validate it, and the server returns 304 without a response body when the resource has not changed.',
    detail: [
      'This saves bandwidth but does not eliminate the request. The client still sends a request each time, but the response is small.',
      'When URLSession receives 304, it automatically uses the cached response to populate the body, provided the cache policy allows it.',
    ],
    aliases: ['If-None-Match', 'Last-Modified'],
    apiTerms: {
      请求头: 'Request Headers',
      响应: 'Response',
    },
    prompt:
      'Send If-None-Match with requests to the list endpoint. When the server returns 304, continue using the local data and update only its timestamp.',
    pitfalls: [
      'If you handle 304 as an error, the UI can become empty.',
      "If you store ETag values yourself, account for changes to the server's generation rules.",
    ],
  },
  'offline-cache': {
    quote:
      'There is no network connection on the subway, and the app opens to a blank screen.',
    summary:
      'Store the last successful response locally. Display the cached data first when offline and refresh it when a connection is available.',
    detail: [
      'A common approach is to persist API data using files, SwiftData, or Core Data. The UI always reads from local storage, while the network only updates that local data. This provides offline support by default.',
      'Define an expiration policy, including how long data remains current and whether to display a message such as Last updated… for stale data.',
    ],
    aliases: ['cache-first'],
    apiTerms: {
      落盘: 'Persist to Disk',
      缓存优先: 'Cache First',
    },
    prompt:
      'Read the home page data from the local cache and display it immediately, then send a request to refresh it. When offline, display the cached data with a label such as Last updated 3 minutes ago.',
    pitfalls: [
      'If you cache data without displaying its age, users may assume that it is current.',
      'If you do not clear or isolate the cache when the signed-in account changes, the next user can see data from the previous account.',
    ],
  },
  'retry-backoff': {
    quote:
      'I retried three times right away when the request failed, and ended up taking down the server.',
    summary:
      "After a failure, retry with exponentially increasing delays (1s, 2s, 4s, and so on). Add jitter so clients don't all retry at the same time.",
    detail: [
      "Retry only transient failures, such as timeouts, 5xx responses, and 429 responses. Don't retry other 4xx responses: retrying won't fix invalid parameters or missing permissions.",
      'Add jitter to randomize the delay. Otherwise, a surge of retries can overwhelm the server just as it recovers.',
    ],
    aliases: ['exponential backoff', 'jitter'],
    apiTerms: {
      实现: 'Implementation',
    },
    prompt:
      'When a request fails, use exponential backoff to retry up to three times, with delays of 1s, 2s, and 4s plus jitter. Retry only timeouts and 5xx responses. Return an error immediately for 4xx responses.',
    pitfalls: [
      'Retrying every error indiscriminately can trigger a lockout on the sign-in endpoint.',
      'Retrying without a limit or jitter can cause a retry storm.',
    ],
  },
  'rate-limit': {
    quote: 'The API returned 429 and said I was making too many requests.',
    summary:
      'The server limits how many requests a client can make within a time window. When the client exceeds that limit, the server returns 429 and can use Retry-After to indicate how long to wait.',
    detail: [
      'Use Retry-After to determine how long to wait. Limit requests on the client too, for example by debouncing search input and preventing repeated button taps.',
      "Don't present 429 as a generic error alert. Queue the request or tell the user they're making too many requests.",
    ],
    aliases: ['429', 'Retry-After'],
    apiTerms: {
      读取: 'Read',
    },
    prompt:
      'When you receive a 429 response, read the delay in seconds from Retry-After and wait before retrying. While waiting, disable the button and display “Too many requests. Try again shortly.”',
    pitfalls: [
      'Retrying a 429 response immediately can prolong rate limiting or get the client blocked.',
      'Without debouncing, a search field sends a request for every character the user types.',
    ],
  },
  'error-handling-network': {
    quote: 'The app crashed as soon as I lost my internet connection.',
    summary:
      'Present a distinct, understandable UI state for each kind of network failure: no internet connection, a timeout, a server error, or an expired sign-in session.',
    detail: [
      'Handle URLError values from URLSession, such as .notConnectedToInternet and .timedOut, separately from HTTP status codes returned in responses.',
      'An error state tells people what happened and what they can do next. At a minimum, offer a Retry button when retrying is appropriate.',
    ],
    aliases: ['URLError'],
    stateNames: {
      解码失败: 'Decoding failure',
    },
    states: {
      '401': 'Refresh the token or ask the user to sign in again.',
      '.notConnectedToInternet': 'Show an offline state and display cached content if available.',
      '.timedOut': 'Explain that the request took too long and offer a retry.',
      '5xx': 'Ask the user to try again later, or retry with backoff.',
      解码失败: 'Treat the failure as a bug, log it for investigation, and display a generic error message.',
    },
    apiTerms: {
      错误类型: 'Error Type',
    },
    prompt:
      'Define a single error enum for the networking layer with offline, timeout, unauthorized, server, and decoding cases. Map each case to a UI state and specify whether it can be retried.',
    pitfalls: [
      'Showing “Network error. Try again.” for every failure makes it hard for users and developers to tell what went wrong.',
      'Without a way to retry from the error state, users may have no choice but to quit and reopen the app.',
    ],
  },
  'idempotency-key': {
    quote: 'I tapped Pay once, but I was charged twice.',
    summary:
      "The client assigns a unique key to each operation that has side effects. The server uses the key to recognize duplicate requests so a retry doesn't repeat the operation.",
    detail: [
      'Before retrying a non-idempotent POST, such as placing an order, making a payment, or sending a message, make sure the original request and its retries use the same idempotency key. Otherwise, a network interruption can result in duplicate submissions.',
      'Generate the key once per user action, such as when the user taps the button, and reuse it for every retry of that action.',
    ],
    aliases: ['Idempotency-Key'],
    apiTerms: {
      请求头: 'Request Header',
    },
    prompt:
      'Include an Idempotency-Key header in payment requests. Generate a UUID when the user taps Pay, and reuse the same UUID for every retry of that payment.',
    pitfalls: [
      'Generating a new key for each retry defeats duplicate detection.',
      'Keeping the key only in memory means a retry after an app relaunch may use a new key.',
    ],
  },
  'network-monitor': {
    quote: 'How can I tell when the user goes offline?',
    summary:
      'Use NWPathMonitor from the Network framework to observe whether the current network path is available and whether it uses Wi-Fi or cellular.',
    detail: [
      'Reachability (SCNetworkReachability) is the older approach. Use NWPathMonitor from the Network framework for new code.',
      "An available network path doesn't guarantee that your domain name resolves or that your server responds. Don't use path monitoring as a substitute for request error handling.",
    ],
    aliases: ['Reachability', 'NWPath'],
    apiTerms: {
      监听: 'Monitoring',
      类型: 'Type',
    },
    prompt:
      'Use NWPathMonitor to observe network changes. Show an offline banner when the network becomes unavailable, and automatically retry the current request when connectivity returns.',
    pitfalls: [
      "Don't rely on path status alone to decide whether to enable features. A path can be available even when your server is down.",
      "Don't run path update callbacks on the main queue. Dispatch UI updates to the main queue instead.",
    ],
  },
  'push-notification': {
    quote: "How can the app receive messages when it isn't open?",
    summary:
      'The device maintains a connection to APNs. Your server sends notifications to APNs, and the system handles delivery and presentation.',
    detail: [
      'The app registers for remote notifications, receives a device token, and forwards it to your server. Your server uses that token to send notifications through APNs. A device token can change, so register at each launch and forward the token you receive.',
      'People can turn off notifications in Settings. Use UNUserNotificationCenter to check the current authorization status and direct people to Settings if they want to enable notifications.',
    ],
    aliases: ['APNs'],
    apiTerms: {
      注册: 'Registration',
      '拿 token': 'Get the Device Token',
      权限: 'Authorization',
    },
    prompt:
      "Register for remote notifications at launch and send the device token to your server. When someone opens the app's settings screen, check notification authorization and, if notifications aren't authorized, show them how to enable notifications in Settings.",
    pitfalls: [
      'Sending the device token only on first launch means notifications can stop reaching the device if the token changes.',
      "Don't assume push notifications are guaranteed to arrive. People can turn them off, and devices may be offline.",
    ],
  },
  apns: {
    quote: 'Are push certificates and device tokens the same thing?',
    summary:
      'Apple Push Notification service (APNs) delivers notifications to devices. Your server authenticates with a certificate or a signing key (.p8), and a device token identifies the destination.',
    detail: [
      'APNs supports certificate-based authentication (.p12) and token-based authentication with an APNs Auth Key (.p8). Certificates are app-specific and can be limited by environment. Token-based authentication is recommended and can use a team-scoped key across multiple apps.',
      'Development (sandbox) and production device tokens are not interchangeable. If your server sends a token to the wrong environment, pushes that work in testing may fail in production.',
    ],
    aliases: ['Apple Push Notification service'],
    apiTerms: {
      'payload 字段': 'Payload field',
    },
    prompt:
      'Authenticate with APNs using a .p8 signing key instead of a certificate. Keep sandbox and production device tokens separate, and include custom fields in the payload so the app can route the notification.',
    pitfalls: [
      'Sending sandbox device tokens to the production endpoint, or vice versa, prevents delivery.',
      'APNs rejects standard notification payloads larger than 4 KB.',
    ],
    confusable: {
      'push-notification': 'APNs is the service your server uses to send remote notifications. Push notifications encompass the app-side flow of registering, receiving, and presenting those notifications.',
    },
  },
  'silent-push': {
    quote:
      'Can my app fetch some data in the background without interrupting the user?',
    summary:
      'A background notification uses content-available: 1 without an alert. It can wake the app to fetch data without presenting a notification to the user.',
    detail: [
      "The system doesn't guarantee delivery or timing. Low Power Mode and other background execution restrictions can prevent delivery. Use background notifications as a best-effort sync trigger, not as a reliable delivery channel.",
      'Finish your work within the time the system allows and call completionHandler. If your app takes too long, the system may give it fewer opportunities to run in the background.',
    ],
    aliases: ['content-available: 1'],
    apiTerms: {
      payload: 'Payload',
      回调: 'Callback',
    },
    prompt:
      'Use a silent push with content-available: 1 to trigger background sync. Fetch and save incremental changes, then call completionHandler within 30 seconds.',
    pitfalls: [
      'If critical updates rely solely on silent pushes, the app may miss them.',
      'Doing too much work in the callback can cause a timeout, and the system may wake the app less often.',
    ],
    confusable: {
      'background-task': "A silent push originates on your server, but delivery isn't guaranteed. A BGTask runs when the system decides to schedule it, so your server doesn't control when it starts.",
    },
  },
  'background-task': {
    quote: 'My app is in the background. Can it still sync periodically?',
    summary:
      'Use a BGAppRefreshTask to request a brief background refresh. The system decides when to wake your app and run the task.',
    detail: [
      'The system schedules tasks based on factors such as how people use your app. It may run a task several times a day or not at all, so use it for refreshes that can wait.',
      'Declare your task identifiers in BGTaskSchedulerPermittedIdentifiers in Info.plist, and register your task handlers during app launch.',
    ],
    aliases: ['BGTaskScheduler', 'BGAppRefreshTask'],
    apiTerms: {
      注册: 'Register',
      提交: 'Submit',
    },
    prompt:
      'Use BGAppRefreshTask to prefetch content on a best-effort daily schedule. Register the task at launch, submit a new request for the next refresh, and call setTaskCompleted when the task finishes or in response to expiration.',
    pitfalls: [
      "Task requests fail if their identifiers aren't listed in BGTaskSchedulerPermittedIdentifiers.",
      "Background refresh is opportunistic. Don't rely on it to run at a specific time.",
    ],
  },
  'background-url-session': {
    quote:
      'When I switch to another app during a large file upload, why has the upload stopped by the time I return?',
    summary:
      'Use a background URLSession to hand transfers off to a system process. Transfers can continue while your app is suspended or after the system terminates it. The system can wake or relaunch your app to deliver transfer events.',
    detail: [
      'For background uploads, create the upload task from a file using fromFile, not from an in-memory Data value. The session can deliver delegate callbacks after your app relaunches.',
      'Use a stable identifier for each background session. Reuse the session rather than creating duplicates with the same identifier, and recreate it with that identifier after relaunch to reconnect to existing transfers.',
    ],
    aliases: ['background(withIdentifier:)'],
    apiTerms: {
      配置: 'Configuration',
      回调: 'Callback',
    },
    prompt:
      'Use a background URLSession with a stable identifier for large file uploads. When the system calls handleEventsForBackgroundURLSession, use the identifier to reconnect the session and its delegate.',
    pitfalls: [
      "An upload task created from an in-memory Data value doesn't support uploading while your app is suspended or no longer running.",
      'Generating a new identifier each time prevents your app from reconnecting to the previous session after relaunch.',
    ],
  },
  'bearer-token': {
    quote: 'After signing in, do I need to send a token with every request?',
    summary:
      'Include the access token in the Authorization header of requests to protected endpoints. If the access token expires and you have a refresh token, use it to obtain a new access token.',
    detail: [
      'Store tokens in the keychain rather than in UserDefaults, where they can be exposed through backups or exports.',
      'If a request returns 401 because its access token is no longer valid, refresh the token and retry the original request. Coordinate concurrent requests so that multiple 401 responses trigger only one refresh.',
    ],
    aliases: ['Authorization: Bearer', 'access token', 'JWT'],
    apiTerms: {
      请求头: 'Request header',
      存储: 'Storage',
    },
    prompt:
      'Store tokens in the keychain and automatically add the Authorization: Bearer header to authenticated requests. Coordinate a single token refresh for concurrent 401 responses, then retry the affected requests. If the refresh fails, return the user to sign-in.',
    pitfalls: [
      'Tokens stored in UserDefaults may be readable in a device backup.',
      "Concurrent refresh operations can overwrite one another's tokens.",
    ],
  },
  'oauth-flow': {
    quote:
      'What happens behind the scenes when someone taps “Sign in with WeChat” or “Sign in with Apple”?',
    summary:
      "In a typical authorization code flow, the app opens the provider's authorization page. After the user approves the request, the provider returns an authorization code that the app or its server exchanges for tokens. The app never handles the user's password.",
    detail: [
      'For native apps that use OAuth, use the authorization code flow with PKCE. The implicit flow, which returns tokens directly from the authorization endpoint, is no longer recommended.',
      "For browser-based authorization on iOS, use ASWebAuthenticationSession to present the provider's authorization page in a system-managed browser session. Many providers block authorization in an embedded WKWebView.",
    ],
    aliases: ['OAuth 2.0', 'PKCE', 'Sign in with Apple'],
    apiTerms: {
      授权会话: 'Authorization session',
      回调: 'Callback',
    },
    prompt:
      'Use ASWebAuthenticationSession for browser-based third-party sign-in with the authorization code flow and PKCE. If you use a custom URL scheme for the callback, register it in Info.plist.',
    pitfalls: [
      'Many providers reject authorization requests made through WKWebView.',
      'Failing to validate the state parameter can leave the authorization flow vulnerable to cross-site request forgery (CSRF).',
    ],
  },
  keychain: {
    quote: 'Where can I store a token securely?',
    summary:
      'The keychain is an encrypted system store for credentials such as tokens, passwords, and private keys. Items may persist after the app is uninstalled.',
    detail: [
      'Use the keychain for small amounts of data, typically a few kilobytes, not as a database. For larger amounts of data, encrypt the data and store it in a file.',
      'You can configure when an item is accessible, for example with `kSecAttrAccessibleAfterFirstUnlock`, and whether it synchronizes through iCloud.',
    ],
    aliases: ['Keychain Services'],
    apiTerms: {
      写入: 'Store',
      读取: 'Retrieve',
      访问级别: 'Accessibility',
    },
    prompt:
      'Store the sign-in token in the keychain with `kSecAttrAccessibleAfterFirstUnlock`, not in `UserDefaults`. Delete it when the user signs out.',
    pitfalls: [
      'Storing a token in `UserDefaults` leaves it unencrypted at the application level.',
      'Assuming that uninstalling the app clears its keychain items can cause the app to retrieve an old credential when the user switches accounts.',
    ],
  },
  'certificate-pinning': {
    quote:
      'How do I prevent a man-in-the-middle attacker from intercepting my requests?',
    summary:
      "Pinning configures the client to expect a specific server certificate or public-key fingerprint and reject the connection if it doesn't match.",
    detail: [
      'Implement `urlSession(_:didReceive:completionHandler:)` in your `URLSessionDelegate`. Use `SecTrust` to evaluate server trust, and continue only if trust evaluation succeeds and the pin matches.',
      'Certificate rotation can break connections. Configure a backup pin and a way to update pins. If you need to inspect HTTPS traffic with a debugging proxy, disable pinning only in Debug builds.',
    ],
    aliases: [
      'SSL pinning',
      'Public key pinning',
      'URLAuthenticationChallenge',
    ],
    apiTerms: {
      挑战: 'Authentication Challenge',
      校验: 'Validate',
    },
    prompt:
      'Pin the payment endpoint using a public-key fingerprint and a backup fingerprint. Disable pinning in Debug builds so you can inspect network traffic.',
    pitfalls: [
      'Configuring only one pin can cause an outage for all clients when the server rotates to a certificate with a different key.',
      'Leaving a debug-only pinning bypass enabled in production lets a debugging proxy intercept traffic.',
    ],
  },
  ats: {
    quote: 'Why does my request to an `http://` endpoint fail?',
    summary:
      'App Transport Security (ATS) requires HTTPS with supported TLS versions and cipher suites by default. To allow cleartext HTTP, configure an exception in `Info.plist`.',
    detail: [
      'Enabling `NSAllowsArbitraryLoads` globally requires justification during App Store review. Prefer a domain-specific exception using `NSExceptionDomains`.',
      'For a local HTTP development server, use `NSAllowsLocalNetworking` where applicable instead of disabling ATS globally.',
    ],
    aliases: ['ATS', 'NSAppTransportSecurity', 'NSAllowsArbitraryLoads'],
    apiTerms: {
      配置: 'Configure',
      本地放行: 'Allow Local Networking',
    },
    prompt:
      "Use `NSExceptionDomains` to allow HTTP only for the test domain. Don't enable `NSAllowsArbitraryLoads`.",
    pitfalls: [
      'Disabling ATS globally can lead to rejection during App Store review.',
      "Overlooking ATS can leave you wondering why the app can't reach a local HTTP server during development.",
    ],
  },
  cors: {
    quote:
      'Why do I get a cross-origin error when I call my API from `WKWebView`?',
    summary:
      "Under the browser's same-origin policy, JavaScript can read a response from another origin only if the server allows it through CORS response headers.",
    detail: [
      "CORS is enforced by browsers and applies to JavaScript requests from pages in `WKWebView`. It doesn't apply to native `URLSession` requests.",
      'Configure the server to return `Access-Control-Allow-Origin`, or use a `WKScriptMessageHandler` bridge to forward specific requests to native code.',
    ],
    aliases: ['Cross-Origin Resource Sharing', 'Same-origin policy'],
    apiTerms: {
      桥接: 'Bridge',
    },
    prompt:
      'If a web page needs to call an API through native code, use `WKScriptMessageHandler` to pass the request to native code, send it with `URLSession`, and return the result to the page.',
    pitfalls: [
      "Mistaking the web view's same-origin policy for an iOS networking restriction.",
      "Custom request headers can trigger an `OPTIONS` preflight request. The browser blocks the cross-origin request if the server doesn't approve the preflight.",
    ],
  },
  'base-url': {
    quote: 'How do I switch between my test and production environments?',
    summary:
      'Configure a base URL for each environment—development, testing, staging, and production—and supply it at build time instead of hardcoding domains.',
    detail: [
      'A common approach is to define URLs in `xcconfig` files and read them from `Info.plist`, or to supply them through environment variables at build time. Avoid hardcoding multiple URLs behind `#if DEBUG`.',
      'An app may use separate base URLs for its API, CDN, and WebSocket connections. Configure each one independently.',
    ],
    aliases: ['API base URL', 'xcconfig'],
    apiTerms: {
      读取: 'Read',
    },
    prompt:
      'Set the API base URL for each environment in an `xcconfig` file and pass it into `Info.plist` at build time. Have the app read the configured value instead of hardcoding domains or switching them with `#if DEBUG`.',
    pitfalls: [
      'A hardcoded domain can cause a test build to use the production backend and its data.',
      'With build-time configuration alone, switching environments requires rebuilding the app.',
    ],
  },
  'mock-server': {
    quote:
      "How can I start building the client if the backend API isn't ready yet?",
    summary:
      'Intercept requests and return predefined responses. In a native app, use a `URLProtocol` subclass to test without contacting a live server.',
    detail: [
      '`URLProtocol` is a Foundation mechanism for handling URL requests. When you register a custom subclass for a session, it can intercept matching requests and either return stubbed data or forward them to the server.',
      'Enable the stub only in Debug builds or test targets. Exclude it from production builds to avoid a security risk.',
    ],
    aliases: ['URLProtocol', 'Stub'],
    apiTerms: {
      注册: 'Register',
      注入: 'Inject',
    },
    prompt:
      'Create an API stub using a `URLProtocol` subclass and register it only in Debug builds. In unit tests, use it to cover success, failure, and timeout cases.',
    pitfalls: [
      'Including stub code in a production build.',
      'Stubbing only successful requests and never testing error handling.',
    ],
  },
  'api-key': {
    quote: 'A third-party SDK asks for an API key. Where should I put it?',
    summary:
      'A server uses an API key to identify a caller. A key embedded in a client app can serve as an identifier, but not as a secret.',
    detail: [
      'Anyone who reverse-engineers an app can recover keys embedded in it. Include only public identifiers in the client. Keep secrets on your server and have it make the API calls on the app’s behalf.',
      'Measures such as Keychain storage and obfuscation offer limited protection. Don’t rely on the client to keep a shared key secret.',
    ],
    aliases: ['App Key', 'Secret', 'Client Secret'],
    apiTerms: {
      配置: 'Configuration',
    },
    prompt:
      'Use an xcconfig file to supply the third-party maps SDK key rather than hard-coding it in source. Keep keys that authorize billable requests on the server and make those requests from there.',
    pitfalls: [
      'Embedding a server-side secret in a client app effectively makes it public.',
      'If you commit a key to a public repository, rotate it immediately.',
    ],
  },
  'feature-flag': {
    quote:
      'The new feature isn’t finished yet, but I’d like to merge it into the main branch.',
    summary:
      'A feature flag controls whether a feature is active, so you can merge unfinished work into the main branch and support gradual rollouts and rollbacks.',
    detail: [
      'A flag can come from local configuration or from a server. If the app can’t fetch the remote configuration, it needs a local default.',
      'Plan when to remove each flag. Keeping flags around indefinitely makes conditional code harder to maintain.',
    ],
    aliases: ['A/B Testing'],
    apiTerms: {
      本地: 'Local',
    },
    prompt:
      'Put the new feature behind a remote flag that defaults to off. If the app can’t fetch the remote configuration, use the local default. Schedule flag removal once the rollout is stable.',
    pitfalls: [
      'A default that doesn’t match the intended production behavior can enable a feature before it’s ready.',
      'Adding flags without removing them leaves dead branches in the code.',
    ],
  },
  'app-store-connect': {
    quote: 'I’ve built the app. How do I submit it to the App Store?',
    summary:
      'Use App Store Connect to manage app versions, builds, TestFlight testing, screenshots, and App Review. The App Store Connect API lets you automate these workflows.',
    detail: [
      'Create an archive in Xcode, upload the build, distribute it to internal testers in TestFlight, submit it to App Review, and then release it.',
      'In CI, use Fastlane with the App Store Connect API to automate build uploads and screenshot workflows. Don’t use a personal account password for automation.',
    ],
    aliases: ['ASC', 'TestFlight', 'App Store Connect API'],
    apiTerms: {
      自动化: 'Automation',
    },
    prompt:
      'Use Fastlane with the App Store Connect API in CI to upload builds and distribute them through TestFlight. Store the credentials in your CI system’s secret store.',
    pitfalls: [
      'Unclear App Review notes can lead to a rejection.',
      'If signing credentials are available only on individual developers’ machines, CI can’t sign builds.',
    ],
  },
  'code-signing': {
    quote: 'The build fails with an error that says the app isn’t signed.',
    summary:
      'Code signing uses a developer certificate to identify the signer and verify that the app hasn’t changed since signing. Apps need to be signed for App Store distribution and debugging on a device.',
    detail: [
      'Signing relies on three components: a certificate that identifies the signer, an App ID that identifies the app, and a provisioning profile that authorizes capabilities and, when applicable, devices.',
      'Automatically manage signing is convenient for small teams. CI workflows often use manual signing with centrally managed credentials.',
    ],
    aliases: ['codesign'],
    apiTerms: {
      命令行: 'Command Line',
    },
    prompt:
      'Configure the project for manual signing. Have CI retrieve the signing certificate, its private key, and the provisioning profile from a secure store, and deselect Automatically manage signing in Xcode.',
    pitfalls: [
      'An expired signing certificate can break builds across the organization.',
      'Automatic signing can fail intermittently in CI, making the issue hard to reproduce.',
    ],
  },
  'provisioning-profile': {
    quote:
      'I can’t install the app on my device for debugging. The error says the provisioning profile is wrong.',
    summary:
      'A provisioning profile authorizes an app to use specific capabilities and ties it to an App ID and one or more signing certificates. For development and ad hoc distribution, it also specifies which devices can run the app.',
    detail: [
      'A development provisioning profile lists the UDIDs of registered devices. An App Store distribution profile doesn’t restrict installation to a device list because the app is distributed through the App Store.',
      'For capabilities such as Push Notifications, Associated Domains, and iCloud, enable the capability for the App ID and use a provisioning profile that authorizes the corresponding entitlements. A mismatch can cause signing to fail.',
    ],
    aliases: ['mobileprovision'],
    apiTerms: {
      查看: 'View',
    },
    prompt:
      'Add the new device to the development provisioning profile, download the updated profile, and reinstall the app. To use push notifications, enable Push Notifications for the App ID and regenerate the profile.',
    pitfalls: [
      'Changing an App ID’s capabilities without updating the provisioning profile can cause signing errors.',
      'An expired provisioning profile can prevent the app from installing on a device.',
    ],
  },
}
