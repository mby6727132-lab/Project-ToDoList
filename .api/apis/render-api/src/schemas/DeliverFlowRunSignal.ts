const DeliverFlowRunSignal = {
  "body": {
    "type": "object",
    "properties": {
      "payload": {
        "description": "The JSON value the flow receives with the signal, up to 250 KB once whitespace is removed. Omit it, or send null, to deliver a signal with no value.",
        "nullable": true,
        "x-go-type": "json.RawMessage"
      }
    },
    "$schema": "http://json-schema.org/draft-04/schema#"
  },
  "metadata": {
    "allOf": [
      {
        "$schema": "http://json-schema.org/draft-04/schema#",
        "type": "object",
        "properties": {
          "flowRunId": {
            "type": "string",
            "examples": [
              "frn-d0hp8fs9c44c73a6f1qg"
            ],
            "description": "The ID of the flow run"
          },
          "channelName": {
            "type": "string",
            "minLength": 1,
            "maxLength": 128,
            "pattern": "^[A-Za-z0-9 ._-]+$",
            "examples": [
              "approval"
            ],
            "description": "The channel to deliver the signal on. The flow receives it by waiting on this channel. Use 1 to 128 letters, digits, spaces, `.`, `_` or `-`. URL-encode spaces, as in `hello%20world`."
          }
        },
        "required": [
          "flowRunId",
          "channelName"
        ]
      }
    ]
  },
  "response": {
    "201": {
      "type": "object",
      "required": [
        "flowRunId",
        "channelName",
        "id"
      ],
      "properties": {
        "flowRunId": {
          "type": "string",
          "examples": [
            "frn-d0hp8fs9c44c73a6f1qg"
          ]
        },
        "channelName": {
          "type": "string",
          "examples": [
            "approval"
          ]
        },
        "id": {
          "type": "string",
          "description": "The ID of the delivered signal.",
          "examples": [
            "019a7c1e-6f2b-7c3d-9a41-2f6c8e0b5d17"
          ]
        }
      },
      "$schema": "http://json-schema.org/draft-04/schema#"
    }
  }
} as const;
export default DeliverFlowRunSignal
