<?php

use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\Request;
use Illuminate\Database\Eloquent\ModelNotFoundException;
use Illuminate\Validation\ValidationException;
use Illuminate\Auth\AuthenticationException;
use Illuminate\Auth\Access\AuthorizationException;
use Symfony\Component\HttpKernel\Exception\HttpExceptionInterface;
use Symfony\Component\HttpKernel\Exception\NotFoundHttpException;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        api: __DIR__.'/../routes/api.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        //
    })
    ->withExceptions(function (Exceptions $exceptions): void {

        // Render API exceptions as JSON.
        $exceptions->shouldRenderJsonWhen(
            fn (Request $request) => $request->is('api/*') || $request->expectsJson()
        );

        // Validation errors (422).
        $exceptions->render(function (ValidationException $e, Request $request) {

            if (!$request->is('api/*')) {
                return null;
            }

            return response()->json([
                'success' => false,
                'error' => true,
                'message' => 'Validation failed.',
                'data' => $e->errors(),
            ], 422);
        });

        // Authentication errors (401).
        $exceptions->render(function (AuthenticationException $e, Request $request) {

            if (!$request->is('api/*')) {
                return null;
            }

            return response()->json([
                'success' => false,
                'error' => true,
                'message' => 'Unauthenticated.',
                'data' => null,
            ], 401);
        });

        // Authorization errors (403).
        $exceptions->render(function (AuthorizationException $e, Request $request) {

            if (!$request->is('api/*')) {
                return null;
            }

            return response()->json([
                'success' => false,
                'error' => true,
                'message' => 'You are not authorized to perform this action.',
                'data' => null,
            ], 403);
        });

        // HTTP errors (404, 405, etc.).
        $exceptions->render(function (HttpExceptionInterface $e, Request $request) {

            if (!$request->is('api/*')) {
                return null;
            }

            $status = $e->getStatusCode();

            // Check whether 404 occurred because a database record was not found.
            $isRecordNotFound = $e instanceof NotFoundHttpException
                && $e->getPrevious() instanceof ModelNotFoundException;

            $message = match (true) {
                $isRecordNotFound => 'Record not found.',
                $status === 404 => 'Resource not found.',
                $status === 405 => 'Method not allowed.',
                default => 'Request could not be processed.',
            };

            return response()->json([
                'success' => false,
                'error' => true,
                'message' => $message,
                'data' => null,
            ], $status);
        });

        // Unexpected server errors (500).
        $exceptions->render(function (\Throwable $e, Request $request) {

            if (!$request->is('api/*')) {
                return null;
            }

            return response()->json([
                'success' => false,
                'error' => true,
                'message' => 'Something went wrong. Please try again.',
                'data' => null,
            ], 500);
        });

    })
    ->create();
