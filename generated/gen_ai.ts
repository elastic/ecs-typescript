/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *	http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */

/**
 * Fields that capture the context of Generative Artificial Intelligence (GenAI) Models requests and responses
 * This field group definition is based on the Gen AI namespace of the OpenTelemetry Semantic Conventions (https://opentelemetry.io/docs/specs/semconv/attributes-registry/gen-ai/).
 */
export interface EcsGenAi {
  agent?: {
    /**
     * Free-form description of the GenAI agent provided by the application.
     */
    description?: string;
    /**
     * The unique identifier of the GenAI agent.
     */
    id?: string;
    /**
     * Human-readable name of the GenAI agent provided by the application.
     */
    name?: string;
  };

  conversation?: {
    /**
     * The unique identifier for a conversation (session, thread), used to store and correlate messages within this conversation.
     */
    id?: string;
  };

  input?: {
    /**
     * The chat history provided to the model as an input.
     */
    messages?: Record<string, unknown>;
  };

  operation?: {
    /**
     * The name of the operation being performed.
     */
    name?: string;
  };

  output?: {
    /**
     * Messages returned by the model where each message represents a specific model response (choice, candidate).
     */
    messages?: Record<string, unknown>;
    /**
     * Represents the content type requested by the client.
     */
    type?: string;
  };

  provider?: {
    /**
     * The Generative AI provider as identified by the client or server instrumentation.
     */
    name?: string;
  };

  request?: {
    choice?: {
      /**
       * The target number of candidate completions to return.
       */
      count?: number;
    };

    /**
     * The encoding formats requested in an embeddings operation, if specified.
     */
    encoding_formats?: Record<string, unknown>;
    /**
     * The frequency penalty setting for the GenAI request.
     */
    frequency_penalty?: number;
    /**
     * The maximum number of tokens the model generates for a request.
     */
    max_tokens?: number;
    /**
     * The name of the GenAI model a request is being made to.
     */
    model?: string;
    /**
     * The presence penalty setting for the GenAI request.
     */
    presence_penalty?: number;
    /**
     * Requests with same seed value more likely to return same result.
     */
    seed?: number;
    /**
     * List of sequences that the model will use to stop generating further tokens.
     */
    stop_sequences?: Record<string, unknown>;
    /**
     * The temperature setting for the GenAI request.
     */
    temperature?: number;
    /**
     * The top_k sampling setting for the GenAI request.
     */
    top_k?: number;
    /**
     * The top_p sampling setting for the GenAI request.
     */
    top_p?: number;
  };

  response?: {
    /**
     * Array of reasons the model stopped generating tokens, corresponding to each generation received.
     */
    finish_reasons?: Record<string, unknown>;
    /**
     * The unique identifier for the completion.
     */
    id?: string;
    /**
     * The name of the model that generated the response.
     */
    model?: string;
  };

  /**
   * The system message or instructions provided to the GenAI model separately from the chat history.
   */
  system_instructions?: Record<string, unknown>;
  token?: {
    /**
     * The type of token being counted.
     */
    type?: string;
  };

  tool?: {
    call?: {
      /**
       * Parameters passed to the tool call.
       */
      arguments?: Record<string, unknown>;
      /**
       * The tool call identifier.
       */
      id?: string;
      /**
       * The result returned by the tool call (if any and if execution was successful).
       */
      result?: Record<string, unknown>;
    };

    /**
     * The list of source system tool definitions available to the GenAI agent or model.
     */
    definitions?: Record<string, unknown>;
    /**
     * Name of the tool utilized by the agent.
     */
    name?: string;
    source?: {
      /**
       * The address of the source the tool came from, when the source is addressable, such as the URL of an MCP server.
       */
      address?: string;
      /**
       * The name of the source the tool came from, such as an MCP server name, a gateway target or a registry id. Identifies where a tool was offered from, as opposed to `gen_ai.tool.name`, which identifies the tool itself. Not set for `inline` tools, which have no external source.
       */
      name?: string;
      /**
       * The type of the source the tool came from. This describes where the tool was offered from, not how it executes (see `gen_ai.tool.type`). `mcp_server`: an MCP server. `gateway_target`: a target behind a tool gateway. `registry`: an entry in a tool registry. `inline`: the tool definition was sent in the request itself (for example a function tool declared in the request's tool list), so no external source offered it. `gen_ai.tool.source.type` and `gen_ai.tool.type` vary independently: for example, `fetch_order_details` is a `function` tool (`gen_ai.tool.type`) offered by a `gateway_target` (`gen_ai.tool.source.type`), and `Slack` is an `extension` tool offered by an `mcp_server`.
       */
      type?: string;
    };

    /**
     * Type of the tool utilized by the agent
     */
    type?: string;
  };

  usage?: {
    cache_read?: {
      /**
       * The number of input tokens served from a provider-managed cache. This value SHOULD be included in `gen_ai.usage.input_tokens`.
       */
      input_tokens?: number;
    };

    cache_write?: {
      /**
       * The number of input tokens written to a provider-managed cache. This value SHOULD be included in `gen_ai.usage.input_tokens`.
       */
      input_tokens?: number;
    };

    /**
     * The number of tokens used in the GenAI input (prompt).
     */
    input_tokens?: number;
    /**
     * The number of tokens used in the GenAI response (completion).
     */
    output_tokens?: number;
  };
}
