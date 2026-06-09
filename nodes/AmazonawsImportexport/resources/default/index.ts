import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "GET Cancel Job",
					"value": "GET Cancel Job",
					"action": "GET Cancel Job",
					"description": "This operation cancels a specified job. Only the job owner can cancel it. The operation fails if the job has already started or is complete.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Operation=CancelJob&Action=CancelJob"
						}
					}
				},
				{
					"name": "POST Cancel Job",
					"value": "POST Cancel Job",
					"action": "POST Cancel Job",
					"description": "This operation cancels a specified job. Only the job owner can cancel it. The operation fails if the job has already started or is complete.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Operation=CancelJob&Action=CancelJob"
						}
					}
				},
				{
					"name": "GET Create Job",
					"value": "GET Create Job",
					"action": "GET Create Job",
					"description": "This operation initiates the process of scheduling an upload or download of your data. You include in the request a manifest that describes the data transfer specifics. The response to the request includes a job ID, which you can use in other operations, a signature that you use to identify your storage device, and the address where you should ship your storage device.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Operation=CreateJob&Action=CreateJob"
						}
					}
				},
				{
					"name": "POST Create Job",
					"value": "POST Create Job",
					"action": "POST Create Job",
					"description": "This operation initiates the process of scheduling an upload or download of your data. You include in the request a manifest that describes the data transfer specifics. The response to the request includes a job ID, which you can use in other operations, a signature that you use to identify your storage device, and the address where you should ship your storage device.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Operation=CreateJob&Action=CreateJob"
						}
					}
				},
				{
					"name": "GET Get Shipping Label",
					"value": "GET Get Shipping Label",
					"action": "GET Get Shipping Label",
					"description": "This operation generates a pre-paid UPS shipping label that you will use to ship your device to AWS for processing.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Operation=GetShippingLabel&Action=GetShippingLabel"
						}
					}
				},
				{
					"name": "POST Get Shipping Label",
					"value": "POST Get Shipping Label",
					"action": "POST Get Shipping Label",
					"description": "This operation generates a pre-paid UPS shipping label that you will use to ship your device to AWS for processing.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Operation=GetShippingLabel&Action=GetShippingLabel"
						}
					}
				},
				{
					"name": "GET Get Status",
					"value": "GET Get Status",
					"action": "GET Get Status",
					"description": "This operation returns information about a job, including where the job is in the processing pipeline, the status of the results, and the signature value associated with the job. You can only return information about jobs you own.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Operation=GetStatus&Action=GetStatus"
						}
					}
				},
				{
					"name": "POST Get Status",
					"value": "POST Get Status",
					"action": "POST Get Status",
					"description": "This operation returns information about a job, including where the job is in the processing pipeline, the status of the results, and the signature value associated with the job. You can only return information about jobs you own.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Operation=GetStatus&Action=GetStatus"
						}
					}
				},
				{
					"name": "GET List Jobs",
					"value": "GET List Jobs",
					"action": "GET List Jobs",
					"description": "This operation returns the jobs associated with the requester. AWS Import/Export lists the jobs in reverse chronological order based on the date of creation. For example if Job Test1 was created 2009Dec30 and Test2 was created 2010Feb05, the ListJobs operation would return Test2 followed by Test1.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Operation=ListJobs&Action=ListJobs"
						}
					}
				},
				{
					"name": "POST List Jobs",
					"value": "POST List Jobs",
					"action": "POST List Jobs",
					"description": "This operation returns the jobs associated with the requester. AWS Import/Export lists the jobs in reverse chronological order based on the date of creation. For example if Job Test1 was created 2009Dec30 and Test2 was created 2010Feb05, the ListJobs operation would return Test2 followed by Test1.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Operation=ListJobs&Action=ListJobs"
						}
					}
				},
				{
					"name": "GET Update Job",
					"value": "GET Update Job",
					"action": "GET Update Job",
					"description": "You use this operation to change the parameters specified in the original manifest file by supplying a new manifest file. The manifest file attached to this request replaces the original manifest file. You can only use the operation after a CreateJob request but before the data transfer starts and you can only use it on jobs you own.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Operation=UpdateJob&Action=UpdateJob"
						}
					}
				},
				{
					"name": "POST Update Job",
					"value": "POST Update Job",
					"action": "POST Update Job",
					"description": "You use this operation to change the parameters specified in the original manifest file by supplying a new manifest file. The manifest file attached to this request replaces the original manifest file. You can only use the operation after a CreateJob request but before the data transfer starts and you can only use it on jobs you own.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Operation=UpdateJob&Action=UpdateJob"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /#Operation=CancelJob&Action=CancelJob",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Cancel Job"
					]
				}
			}
		},
		{
			"displayName": "Job ID",
			"name": "JobId",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "JobId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Cancel Job"
					]
				}
			}
		},
		{
			"displayName": "API Version",
			"name": "APIVersion",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "APIVersion",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Cancel Job"
					]
				}
			}
		},
		{
			"displayName": "Operation",
			"name": "Operation",
			"required": true,
			"default": "CancelJob",
			"type": "options",
			"options": [
				{
					"name": "Cancel Job",
					"value": "CancelJob"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Operation",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Cancel Job"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "CancelJob",
			"type": "options",
			"options": [
				{
					"name": "Cancel Job",
					"value": "CancelJob"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Cancel Job"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-06-01",
			"type": "options",
			"options": [
				{
					"name": "2010 06 01",
					"value": "2010-06-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Cancel Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v2",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Cancel Job"
					]
				}
			}
		},
		{
			"displayName": "POST /#Operation=CancelJob&Action=CancelJob",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Cancel Job"
					]
				}
			}
		},
		{
			"displayName": "Operation",
			"name": "Operation",
			"required": true,
			"default": "CancelJob",
			"type": "options",
			"options": [
				{
					"name": "Cancel Job",
					"value": "CancelJob"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Operation",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Cancel Job"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "CancelJob",
			"type": "options",
			"options": [
				{
					"name": "Cancel Job",
					"value": "CancelJob"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Cancel Job"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-06-01",
			"type": "options",
			"options": [
				{
					"name": "2010 06 01",
					"value": "2010-06-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Cancel Job"
					]
				}
			}
		},
		{
			"displayName": "POST /#Operation=CancelJob&Action=CancelJob<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Cancel Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v2",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Cancel Job"
					]
				}
			}
		},
		{
			"displayName": "GET /#Operation=CreateJob&Action=CreateJob",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Job"
					]
				}
			}
		},
		{
			"displayName": "Job Type",
			"name": "JobType",
			"required": true,
			"description": "",
			"default": "Import",
			"type": "options",
			"options": [
				{
					"name": "Import",
					"value": "Import"
				},
				{
					"name": "Export",
					"value": "Export"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "JobType",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Job"
					]
				}
			}
		},
		{
			"displayName": "Manifest",
			"name": "Manifest",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Manifest",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Job"
					]
				}
			}
		},
		{
			"displayName": "Manifest Addendum",
			"name": "ManifestAddendum",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ManifestAddendum",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Job"
					]
				}
			}
		},
		{
			"displayName": "Validate Only",
			"name": "ValidateOnly",
			"required": true,
			"description": "",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "ValidateOnly",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Job"
					]
				}
			}
		},
		{
			"displayName": "API Version",
			"name": "APIVersion",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "APIVersion",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Job"
					]
				}
			}
		},
		{
			"displayName": "Operation",
			"name": "Operation",
			"required": true,
			"default": "CreateJob",
			"type": "options",
			"options": [
				{
					"name": "Create Job",
					"value": "CreateJob"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Operation",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Job"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "CreateJob",
			"type": "options",
			"options": [
				{
					"name": "Create Job",
					"value": "CreateJob"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Job"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-06-01",
			"type": "options",
			"options": [
				{
					"name": "2010 06 01",
					"value": "2010-06-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v2",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Job"
					]
				}
			}
		},
		{
			"displayName": "POST /#Operation=CreateJob&Action=CreateJob",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Job"
					]
				}
			}
		},
		{
			"displayName": "Operation",
			"name": "Operation",
			"required": true,
			"default": "CreateJob",
			"type": "options",
			"options": [
				{
					"name": "Create Job",
					"value": "CreateJob"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Operation",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Job"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "CreateJob",
			"type": "options",
			"options": [
				{
					"name": "Create Job",
					"value": "CreateJob"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Job"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-06-01",
			"type": "options",
			"options": [
				{
					"name": "2010 06 01",
					"value": "2010-06-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Job"
					]
				}
			}
		},
		{
			"displayName": "POST /#Operation=CreateJob&Action=CreateJob<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v2",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Job"
					]
				}
			}
		},
		{
			"displayName": "GET /#Operation=GetShippingLabel&Action=GetShippingLabel",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Shipping Label"
					]
				}
			}
		},
		{
			"displayName": "Job Ids",
			"name": "jobIds",
			"required": true,
			"description": "",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "jobIds",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Shipping Label"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Shipping Label"
					]
				}
			}
		},
		{
			"displayName": "Company",
			"name": "company",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "company",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Shipping Label"
					]
				}
			}
		},
		{
			"displayName": "Phone Number",
			"name": "phoneNumber",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "phoneNumber",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Shipping Label"
					]
				}
			}
		},
		{
			"displayName": "Country",
			"name": "country",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "country",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Shipping Label"
					]
				}
			}
		},
		{
			"displayName": "State Or Province",
			"name": "stateOrProvince",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "stateOrProvince",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Shipping Label"
					]
				}
			}
		},
		{
			"displayName": "City",
			"name": "city",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "city",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Shipping Label"
					]
				}
			}
		},
		{
			"displayName": "Postal Code",
			"name": "postalCode",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "postalCode",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Shipping Label"
					]
				}
			}
		},
		{
			"displayName": "Street 1",
			"name": "street1",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "street1",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Shipping Label"
					]
				}
			}
		},
		{
			"displayName": "Street 2",
			"name": "street2",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "street2",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Shipping Label"
					]
				}
			}
		},
		{
			"displayName": "Street 3",
			"name": "street3",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "street3",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Shipping Label"
					]
				}
			}
		},
		{
			"displayName": "API Version",
			"name": "APIVersion",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "APIVersion",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Shipping Label"
					]
				}
			}
		},
		{
			"displayName": "Operation",
			"name": "Operation",
			"required": true,
			"default": "GetShippingLabel",
			"type": "options",
			"options": [
				{
					"name": "Get Shipping Label",
					"value": "GetShippingLabel"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Operation",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Shipping Label"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "GetShippingLabel",
			"type": "options",
			"options": [
				{
					"name": "Get Shipping Label",
					"value": "GetShippingLabel"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Shipping Label"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-06-01",
			"type": "options",
			"options": [
				{
					"name": "2010 06 01",
					"value": "2010-06-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Shipping Label"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v2",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Shipping Label"
					]
				}
			}
		},
		{
			"displayName": "POST /#Operation=GetShippingLabel&Action=GetShippingLabel",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Shipping Label"
					]
				}
			}
		},
		{
			"displayName": "Operation",
			"name": "Operation",
			"required": true,
			"default": "GetShippingLabel",
			"type": "options",
			"options": [
				{
					"name": "Get Shipping Label",
					"value": "GetShippingLabel"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Operation",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Shipping Label"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "GetShippingLabel",
			"type": "options",
			"options": [
				{
					"name": "Get Shipping Label",
					"value": "GetShippingLabel"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Shipping Label"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-06-01",
			"type": "options",
			"options": [
				{
					"name": "2010 06 01",
					"value": "2010-06-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Shipping Label"
					]
				}
			}
		},
		{
			"displayName": "POST /#Operation=GetShippingLabel&Action=GetShippingLabel<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Shipping Label"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v2",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Shipping Label"
					]
				}
			}
		},
		{
			"displayName": "GET /#Operation=GetStatus&Action=GetStatus",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Status"
					]
				}
			}
		},
		{
			"displayName": "Job ID",
			"name": "JobId",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "JobId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Status"
					]
				}
			}
		},
		{
			"displayName": "API Version",
			"name": "APIVersion",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "APIVersion",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Status"
					]
				}
			}
		},
		{
			"displayName": "Operation",
			"name": "Operation",
			"required": true,
			"default": "GetStatus",
			"type": "options",
			"options": [
				{
					"name": "Get Status",
					"value": "GetStatus"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Operation",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Status"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "GetStatus",
			"type": "options",
			"options": [
				{
					"name": "Get Status",
					"value": "GetStatus"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Status"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-06-01",
			"type": "options",
			"options": [
				{
					"name": "2010 06 01",
					"value": "2010-06-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Status"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v2",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Status"
					]
				}
			}
		},
		{
			"displayName": "POST /#Operation=GetStatus&Action=GetStatus",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Status"
					]
				}
			}
		},
		{
			"displayName": "Operation",
			"name": "Operation",
			"required": true,
			"default": "GetStatus",
			"type": "options",
			"options": [
				{
					"name": "Get Status",
					"value": "GetStatus"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Operation",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Status"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "GetStatus",
			"type": "options",
			"options": [
				{
					"name": "Get Status",
					"value": "GetStatus"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Status"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-06-01",
			"type": "options",
			"options": [
				{
					"name": "2010 06 01",
					"value": "2010-06-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Status"
					]
				}
			}
		},
		{
			"displayName": "POST /#Operation=GetStatus&Action=GetStatus<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Status"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v2",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Status"
					]
				}
			}
		},
		{
			"displayName": "GET /#Operation=ListJobs&Action=ListJobs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Jobs"
					]
				}
			}
		},
		{
			"displayName": "Max Jobs",
			"name": "MaxJobs",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxJobs",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Jobs"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Jobs"
					]
				}
			}
		},
		{
			"displayName": "API Version",
			"name": "APIVersion",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "APIVersion",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Jobs"
					]
				}
			}
		},
		{
			"displayName": "Operation",
			"name": "Operation",
			"required": true,
			"default": "ListJobs",
			"type": "options",
			"options": [
				{
					"name": "List Jobs",
					"value": "ListJobs"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Operation",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Jobs"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ListJobs",
			"type": "options",
			"options": [
				{
					"name": "List Jobs",
					"value": "ListJobs"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Jobs"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-06-01",
			"type": "options",
			"options": [
				{
					"name": "2010 06 01",
					"value": "2010-06-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Jobs"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v2",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Jobs"
					]
				}
			}
		},
		{
			"displayName": "POST /#Operation=ListJobs&Action=ListJobs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Jobs"
					]
				}
			}
		},
		{
			"displayName": "Max Jobs",
			"name": "MaxJobs",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxJobs",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Jobs"
					]
				}
			}
		},
		{
			"displayName": "Marker",
			"name": "Marker",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Marker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Jobs"
					]
				}
			}
		},
		{
			"displayName": "Operation",
			"name": "Operation",
			"required": true,
			"default": "ListJobs",
			"type": "options",
			"options": [
				{
					"name": "List Jobs",
					"value": "ListJobs"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Operation",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Jobs"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ListJobs",
			"type": "options",
			"options": [
				{
					"name": "List Jobs",
					"value": "ListJobs"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Jobs"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-06-01",
			"type": "options",
			"options": [
				{
					"name": "2010 06 01",
					"value": "2010-06-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Jobs"
					]
				}
			}
		},
		{
			"displayName": "POST /#Operation=ListJobs&Action=ListJobs<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Jobs"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v2",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Jobs"
					]
				}
			}
		},
		{
			"displayName": "GET /#Operation=UpdateJob&Action=UpdateJob",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Job"
					]
				}
			}
		},
		{
			"displayName": "Job ID",
			"name": "JobId",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "JobId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Job"
					]
				}
			}
		},
		{
			"displayName": "Manifest",
			"name": "Manifest",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Manifest",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Job"
					]
				}
			}
		},
		{
			"displayName": "Job Type",
			"name": "JobType",
			"required": true,
			"description": "",
			"default": "Import",
			"type": "options",
			"options": [
				{
					"name": "Import",
					"value": "Import"
				},
				{
					"name": "Export",
					"value": "Export"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "JobType",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Job"
					]
				}
			}
		},
		{
			"displayName": "Validate Only",
			"name": "ValidateOnly",
			"required": true,
			"description": "",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "ValidateOnly",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Job"
					]
				}
			}
		},
		{
			"displayName": "API Version",
			"name": "APIVersion",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "APIVersion",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Job"
					]
				}
			}
		},
		{
			"displayName": "Operation",
			"name": "Operation",
			"required": true,
			"default": "UpdateJob",
			"type": "options",
			"options": [
				{
					"name": "Update Job",
					"value": "UpdateJob"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Operation",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Job"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "UpdateJob",
			"type": "options",
			"options": [
				{
					"name": "Update Job",
					"value": "UpdateJob"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Job"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-06-01",
			"type": "options",
			"options": [
				{
					"name": "2010 06 01",
					"value": "2010-06-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v2",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Job"
					]
				}
			}
		},
		{
			"displayName": "POST /#Operation=UpdateJob&Action=UpdateJob",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Update Job"
					]
				}
			}
		},
		{
			"displayName": "Operation",
			"name": "Operation",
			"required": true,
			"default": "UpdateJob",
			"type": "options",
			"options": [
				{
					"name": "Update Job",
					"value": "UpdateJob"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Operation",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Update Job"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "UpdateJob",
			"type": "options",
			"options": [
				{
					"name": "Update Job",
					"value": "UpdateJob"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Update Job"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-06-01",
			"type": "options",
			"options": [
				{
					"name": "2010 06 01",
					"value": "2010-06-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Update Job"
					]
				}
			}
		},
		{
			"displayName": "POST /#Operation=UpdateJob&Action=UpdateJob<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Update Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v2",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Update Job"
					]
				}
			}
		},
];
